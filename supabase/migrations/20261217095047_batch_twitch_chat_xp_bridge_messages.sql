CREATE OR REPLACE FUNCTION public.award_chat_xp_bridge_batch(p_messages jsonb)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO ''
AS $function$
DECLARE
  v_item jsonb;
  v_message_id text;
  v_twitch_user_id text;
  v_login text;
  v_message text;
  v_user_id uuid;
  v_is_blocked boolean;
  v_profile_complete boolean;
  v_result jsonb;
  v_results jsonb := '[]'::jsonb;
  v_processed_ids jsonb := '[]'::jsonb;
BEGIN
  IF current_user <> 'service_role' AND current_user <> 'postgres' THEN
    RAISE EXCEPTION 'service_role_only';
  END IF;

  IF jsonb_typeof(p_messages) IS DISTINCT FROM 'array'
     OR jsonb_array_length(p_messages) < 1
     OR jsonb_array_length(p_messages) > 30 THEN
    RAISE EXCEPTION 'invalid_batch_size';
  END IF;

  FOR v_item IN
    SELECT value FROM jsonb_array_elements(p_messages) AS items(value)
  LOOP
    v_message_id := NULLIF(BTRIM(v_item->>'message_id'), '');
    v_twitch_user_id := NULLIF(BTRIM(v_item->>'twitch_user_id'), '');
    v_login := LOWER(COALESCE(BTRIM(v_item->>'login'), ''));
    v_message := BTRIM(COALESCE(v_item->>'message', ''));

    IF v_message_id IS NULL OR LENGTH(v_message_id) > 160
       OR v_twitch_user_id IS NULL OR LENGTH(v_twitch_user_id) > 32
       OR v_message = '' OR LENGTH(v_message) > 1000 THEN
      v_results := v_results || jsonb_build_array(
        jsonb_build_object('message_id', v_message_id, 'ok', true, 'ignored', 'invalid_message')
      );
      IF v_message_id IS NOT NULL THEN
        v_processed_ids := v_processed_ids || jsonb_build_array(v_message_id);
      END IF;
      CONTINUE;
    END IF;

    IF v_login = ANY(ARRAY[
      'nightbot','streamelements','streamlabs','moobot','fossabot',
      'wizebot','botrix','soundalerts','commanderroot'
    ]) THEN
      v_results := v_results || jsonb_build_array(
        jsonb_build_object('message_id', v_message_id, 'ok', true, 'ignored', 'bot')
      );
      v_processed_ids := v_processed_ids || jsonb_build_array(v_message_id);
      CONTINUE;
    END IF;

    SELECT u.id, u.is_blocked, u.profile_complete
      INTO v_user_id, v_is_blocked, v_profile_complete
    FROM public.users AS u
    WHERE u.twitch_user_id = v_twitch_user_id
    LIMIT 1;

    IF NOT FOUND OR v_user_id IS NULL OR COALESCE(v_is_blocked, false)
       OR NOT COALESCE(v_profile_complete, false) THEN
      v_results := v_results || jsonb_build_array(
        jsonb_build_object('message_id', v_message_id, 'ok', true, 'ignored', 'profile_not_eligible')
      );
      v_processed_ids := v_processed_ids || jsonb_build_array(v_message_id);
      CONTINUE;
    END IF;

    v_result := public.award_chat_xp_bridge(v_user_id, v_message_id, 'twitch');
    v_results := v_results || jsonb_build_array(
      jsonb_build_object('message_id', v_message_id, 'result', v_result)
    );
    v_processed_ids := v_processed_ids || jsonb_build_array(v_message_id);
  END LOOP;

  RETURN jsonb_build_object(
    'ok', true,
    'processed_count', jsonb_array_length(v_processed_ids),
    'processed_message_ids', v_processed_ids,
    'results', v_results
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.award_chat_xp_bridge_batch(jsonb) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.award_chat_xp_bridge_batch(jsonb) TO service_role;
