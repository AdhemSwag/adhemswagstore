-- REVIEW-ONLY PATCH: the production database is not changed by this file.
-- Require recent viewer activity before a minute can award watch XP/FNC.
-- The five-minute grace matches public.record_watch_activity().
CREATE OR REPLACE FUNCTION private.process_fnc_reward_tick()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'pg_catalog', 'public'
AS $function$
declare
  s record;
  cfg record;
  sys record;
  tick timestamptz;
  xp_amt bigint;
  fnc_amt bigint;
  base_fnc bigint;
  xp_multiplier numeric;
  awarded_xp bigint := 0;
  awarded_fnc bigint := 0;
  sessions_count bigint := 0;
  daily_used bigint;
begin
  select * into cfg from public.fnc_settings where id = 1;
  select * into sys from public.system_config where id = true;
  tick := date_trunc('minute', now());

  if cfg.id is null then
    return jsonb_build_object('ok', true, 'reason', 'no settings');
  end if;

  for s in
    select ws.id as session_id,
           ws.user_id,
           coalesce(ws.is_subscriber, false) as is_subscriber,
           coalesce(ws.subscription_tier, case when ws.is_subscriber then 1 else 0 end) as subscription_tier
    from public.watch_sessions ws
    join public.users u on u.id = ws.user_id
    where ws.ended_at is null
      and ws.platform = 'twitch'
      and ws.last_seen_at >= now() - interval '2 minutes'
      and ws.last_activity_at >= now() - interval '5 minutes'
      and coalesce(u.is_blocked, false) = false
      and coalesce(u.profile_complete, false) = true
      and u.twitch_user_id is not null
      and not exists (select 1 from public.admin_users au where au.user_id = ws.user_id)
    order by ws.user_id, ws.id
  loop
    sessions_count := sessions_count + 1;

    perform pg_advisory_xact_lock(hashtextextended(s.user_id::text, 0));

    if exists (
      select 1 from public.fnc_reward_ticks t
      where t.user_id = s.user_id
        and t.tick_minute = tick
    ) then
      continue;
    end if;

    if not coalesce(sys.xp_enabled, false)
       and not (coalesce(sys.points_enabled, false) and coalesce(cfg.enabled, false)) then
      continue;
    end if;

    xp_multiplier := case s.subscription_tier
      when 1 then 2
      when 2 then 3
      when 3 then 4
      else 1
    end;

    xp_amt := case
      when coalesce(sys.xp_enabled, false)
      then round(greatest(coalesce(cfg.xp_per_minute, 0), 0) * xp_multiplier)::bigint
      else 0
    end;

    base_fnc := case
      when coalesce(sys.points_enabled, false)
       and coalesce(cfg.enabled, false)
       and extract(minute from tick)::int % greatest(coalesce(cfg.interval_minutes, 1), 1) = 0
      then greatest(coalesce(cfg.amount, 0), 0)
      else 0
    end;

    fnc_amt := round(base_fnc * xp_multiplier)::bigint;

    if fnc_amt > 0 and coalesce(cfg.daily_fnc_limit, 0) > 0 then
      select coalesce(sum(t2.amount), 0) into daily_used
      from public.transactions t2
      where t2.user_id = s.user_id
        and t2.type = 'watch_fnc'
        and t2.created_at >= date_trunc('day', now());
      fnc_amt := greatest(0, least(fnc_amt, coalesce(cfg.daily_fnc_limit, 0) - daily_used));
    end if;

    update public.users
    set xp = xp + xp_amt,
        monthly_xp = monthly_xp + xp_amt,
        total_watch_minutes = total_watch_minutes + 1,
        fnc_points = fnc_points + fnc_amt,
        total_fnc_earned = total_fnc_earned + fnc_amt,
        updated_at = now()
    where id = s.user_id;

    update public.watch_sessions
    set active_minutes = active_minutes + 1
    where id = s.session_id;

    if xp_amt > 0 then
      insert into public.transactions(user_id, type, amount, source, metadata, platform)
      values (
        s.user_id, 'watch_xp', xp_amt, 'watch',
        jsonb_build_object(
          'session_id', s.session_id,
          'tick', tick,
          'subscriber', s.is_subscriber,
          'subscription_tier', s.subscription_tier,
          'xp_multiplier', xp_multiplier
        ),
        'twitch'
      );
      awarded_xp := awarded_xp + xp_amt;
    end if;

    if fnc_amt > 0 then
      insert into public.transactions(user_id, type, amount, source, metadata, platform)
      values (
        s.user_id, 'watch_fnc', fnc_amt, 'watch',
        jsonb_build_object(
          'session_id', s.session_id,
          'tick', tick,
          'subscriber', s.is_subscriber,
          'subscription_tier', s.subscription_tier,
          'multiplier', xp_multiplier
        ),
        'twitch'
      );
      awarded_fnc := awarded_fnc + fnc_amt;
    end if;

    insert into public.fnc_reward_ticks(user_id, session_id, tick_minute, xp_awarded, fnc_awarded)
    values (s.user_id, s.session_id, tick, xp_amt, fnc_amt);
  end loop;

  return jsonb_build_object(
    'ok', true,
    'sessions', sessions_count,
    'xp_awarded', awarded_xp,
    'fnc_awarded', awarded_fnc,
    'tick', tick
  );
end;
$function$;
