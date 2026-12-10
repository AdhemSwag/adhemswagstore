-- Keep the trusted server-only guard compatible with PostgREST's JWT claim formats.
-- The EXECUTE ACL remains restricted to service_role; this adds a robust claim lookup
-- without allowing anon/authenticated callers to apply official match results.
do $migration$
declare
  v_definition text;
  v_old text := 'if coalesce(current_setting(''request.jwt.claim.role'', true), '''') <> ''service_role'' then';
  v_new text := 'if coalesce(auth.jwt() ->> ''role'', current_setting(''request.jwt.claim.role'', true), (nullif(current_setting(''request.jwt.claims'', true), '''')::jsonb ->> ''role''), '''') <> ''service_role'' then';
begin
  select pg_get_functiondef(p.oid)
    into v_definition
  from pg_proc p
  join pg_namespace n on n.oid = p.pronamespace
  where n.nspname = 'public'
    and p.proname = 'pickem_apply_auto_result'
    and pg_get_function_identity_arguments(p.oid) = 'p_match_id uuid, p_winner_team text, p_score_team_a integer, p_score_team_b integer, p_external_match_id text';

  if v_definition is null then
    raise exception 'pickem_apply_auto_result_not_found';
  end if;
  if position(v_old in v_definition) = 0 then
    raise exception 'expected_service_role_guard_not_found';
  end if;
  v_definition := replace(v_definition, v_old, v_new);
  execute v_definition;
end
$migration$;
