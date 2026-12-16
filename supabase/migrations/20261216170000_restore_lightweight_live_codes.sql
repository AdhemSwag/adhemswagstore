-- Restore Live Codes as a low-traffic, RPC-only FNC feature.
-- Viewer redemption is one authenticated database RPC; there is no polling or Edge Function dependency.

create table public.live_codes (
  id uuid primary key default gen_random_uuid(),
  code text not null unique,
  reward_fnc bigint not null check (reward_fnc > 0 and reward_fnc <= 10000000),
  max_uses integer not null default 1 check (max_uses between 1 and 100000),
  uses_count integer not null default 0 check (uses_count >= 0),
  active boolean not null default true,
  expires_at timestamptz,
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.live_code_redemptions (
  id uuid primary key default gen_random_uuid(),
  code_id uuid not null references public.live_codes(id) on delete restrict,
  user_id uuid not null references public.users(id) on delete restrict,
  reward_fnc bigint not null check (reward_fnc > 0),
  transaction_id uuid references public.transactions(id) on delete set null,
  redeemed_at timestamptz not null default now(),
  unique(code_id, user_id)
);

create index live_code_redemptions_user_time_idx on public.live_code_redemptions(user_id, redeemed_at desc);
create index live_codes_active_created_idx on public.live_codes(active, created_at desc);

alter table public.live_codes enable row level security;
alter table public.live_code_redemptions enable row level security;
revoke all on public.live_codes, public.live_code_redemptions from anon, authenticated;
grant select on public.live_codes to authenticated;
create policy live_codes_admin_read on public.live_codes for select to authenticated
using (exists(select 1 from public.admin_users a where a.user_id = auth.uid()));

create or replace function public.admin_create_live_code(
  p_code text, p_reward_fnc bigint, p_max_uses integer default 1, p_expires_at timestamptz default null
) returns jsonb
language plpgsql security definer set search_path = ''
as $$
declare
  v_code text := upper(btrim(coalesce(p_code,'')));
  v_id uuid;
begin
  if auth.uid() is null or not exists(select 1 from public.admin_users a where a.user_id=auth.uid()) then raise exception 'admin_only'; end if;
  if length(v_code)<4 or length(v_code)>64 or v_code !~ '^[A-Z0-9-]+$' then raise exception 'invalid_code_format'; end if;
  if p_reward_fnc is null or p_reward_fnc<1 or p_reward_fnc>10000000 then raise exception 'invalid_reward_amount'; end if;
  if p_max_uses is null or p_max_uses<1 or p_max_uses>100000 then raise exception 'invalid_max_uses'; end if;
  if p_expires_at is not null and p_expires_at<=now() then raise exception 'expiration_must_be_future'; end if;
  insert into public.live_codes(code,reward_fnc,max_uses,expires_at,created_by)
  values(v_code,p_reward_fnc,p_max_uses,p_expires_at,auth.uid()) returning id into v_id;
  return jsonb_build_object('ok',true,'id',v_id,'code',v_code,'reward_fnc',p_reward_fnc,'max_uses',p_max_uses);
exception when unique_violation then raise exception 'code_already_exists';
end;
$$;

create or replace function public.admin_disable_live_code(p_code_id uuid)
returns jsonb language plpgsql security definer set search_path = ''
as $$
begin
  if auth.uid() is null or not exists(select 1 from public.admin_users a where a.user_id=auth.uid()) then raise exception 'admin_only'; end if;
  update public.live_codes set active=false,updated_at=now() where id=p_code_id and active=true;
  return jsonb_build_object('ok',true,'disabled',found);
end;
$$;

create or replace function public.redeem_live_code(p_code text)
returns jsonb language plpgsql security definer set search_path = ''
as $$
declare
  v_user_id uuid := auth.uid();
  v_code public.live_codes%rowtype;
  v_profile public.users%rowtype;
  v_redemption_id uuid;
  v_transaction_id uuid;
  v_new_balance bigint;
begin
  if v_user_id is null then raise exception 'authentication_required'; end if;
  select * into v_profile from public.users u where u.id=v_user_id for update;
  if not found then raise exception 'profile_not_found'; end if;
  if not coalesce(v_profile.profile_complete,false) then raise exception 'complete_profile_required'; end if;
  if coalesce(v_profile.is_blocked,false) or coalesce(v_profile.is_test,false) then raise exception 'account_not_eligible'; end if;
  if nullif(btrim(coalesce(v_profile.twitch_user_id,'')),'') is null then raise exception 'connect_twitch_first'; end if;
  if exists(select 1 from public.admin_users a where a.user_id=v_user_id) then raise exception 'admin_accounts_not_eligible'; end if;

  select * into v_code from public.live_codes c where c.code=upper(btrim(coalesce(p_code,''))) for update;
  if not found then raise exception 'invalid_code'; end if;
  if not v_code.active then raise exception 'code_disabled'; end if;
  if v_code.expires_at is not null and v_code.expires_at<=now() then raise exception 'code_expired'; end if;
  if v_code.uses_count>=v_code.max_uses then raise exception 'code_fully_redeemed'; end if;
  if exists(select 1 from public.live_code_redemptions r where r.code_id=v_code.id and r.user_id=v_user_id) then raise exception 'code_already_used_by_you'; end if;

  insert into public.live_code_redemptions(code_id,user_id,reward_fnc)
  values(v_code.id,v_user_id,v_code.reward_fnc) returning id into v_redemption_id;
  update public.live_codes set uses_count=uses_count+1,updated_at=now() where id=v_code.id;
  update public.users set fnc_points=coalesce(fnc_points,0)+v_code.reward_fnc,
    total_fnc_earned=coalesce(total_fnc_earned,0)+v_code.reward_fnc,updated_at=now()
    where id=v_user_id returning fnc_points into v_new_balance;

  insert into public.transactions(user_id,type,amount,source,external_event_id,metadata,platform)
  values(v_user_id,'admin_adjustment',v_code.reward_fnc,'live_code',
    'live_code:'||v_code.id::text||':'||v_user_id::text,
    jsonb_build_object('live_code_id',v_code.id,'live_code_redemption_id',v_redemption_id,'code',v_code.code,'reward_fnc',v_code.reward_fnc),
    'twitch') returning id into v_transaction_id;
  update public.live_code_redemptions set transaction_id=v_transaction_id where id=v_redemption_id;
  return jsonb_build_object('ok',true,'reward_fnc',v_code.reward_fnc,'balance',v_new_balance);
end;
$$;

revoke all on function public.admin_create_live_code(text,bigint,integer,timestamptz) from public, anon;
revoke all on function public.admin_disable_live_code(uuid) from public, anon;
revoke all on function public.redeem_live_code(text) from public, anon;
grant execute on function public.admin_create_live_code(text,bigint,integer,timestamptz) to authenticated;
grant execute on function public.admin_disable_live_code(uuid) to authenticated;
grant execute on function public.redeem_live_code(text) to authenticated;
