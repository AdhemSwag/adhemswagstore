CREATE OR REPLACE FUNCTION public.record_watch_activity(p_session_id uuid, p_activity boolean)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  uid uuid := auth.uid();
  s record;
  now_ts timestamptz := now();
  today_algiers date := (now() AT TIME ZONE 'Africa/Algiers')::date;
  afk_grace interval := interval '5 minutes';
  current_streak integer;
  last_day date;
BEGIN
  IF uid IS NULL THEN RAISE EXCEPTION 'unauthorized'; END IF;

  SELECT id, last_activity_at, ended_at, active_minutes, last_seen_at
    INTO s
  FROM public.watch_sessions
  WHERE id = p_session_id AND user_id = uid AND platform = 'twitch'
  FOR UPDATE;

  IF s.id IS NULL OR s.ended_at IS NOT NULL THEN
    RETURN jsonb_build_object('ok', true, 'tracking', false, 'reason', 'session_not_active');
  END IF;

  IF p_activity THEN
    UPDATE public.watch_sessions SET last_activity_at = now_ts
      WHERE id = s.id AND ended_at IS NULL;

    IF COALESCE(s.active_minutes, 0) >= 10
       AND s.last_seen_at >= now_ts - interval '2 minutes' THEN
      SELECT streak, streak_last_activity_date
        INTO current_streak, last_day
      FROM public.users WHERE id = uid FOR UPDATE;

      IF last_day IS DISTINCT FROM today_algiers THEN
        UPDATE public.users
        SET streak = CASE
              WHEN last_day = today_algiers - 1 THEN COALESCE(current_streak, 0) + 1
              ELSE 1
            END,
            streak_last_activity_date = today_algiers
        WHERE id = uid;
      END IF;
    END IF;

    RETURN jsonb_build_object('ok', true, 'tracking', true, 'afk', false, 'session_id', s.id);
  END IF;

  -- AFK pauses rewards through the reward tick's last_activity_at gate.
  -- Keep the Twitch session open so a real viewer can resume after interacting;
  -- closing it here made a brief AFK period irreversible until the next sync.
  IF now_ts - COALESCE(s.last_activity_at, now_ts) >= afk_grace THEN
    RETURN jsonb_build_object('ok', true, 'tracking', false, 'afk', true, 'session_id', s.id);
  END IF;

  RETURN jsonb_build_object('ok', true, 'tracking', true, 'afk', true, 'grace', true, 'session_id', s.id);
END;
$function$;