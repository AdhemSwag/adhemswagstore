-- Admin-only FNC analytics. Read-only aggregation; does not modify balances or reward rules.
CREATE OR REPLACE FUNCTION public.admin_fnc_analytics_v1()
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $function$
DECLARE
  v_result jsonb;
BEGIN
  IF auth.uid() IS NULL OR NOT EXISTS (
    SELECT 1 FROM public.admin_users au WHERE au.user_id = auth.uid()
  ) THEN
    RAISE EXCEPTION 'Admin access required' USING ERRCODE = '42501';
  END IF;

  WITH bounds AS (
    SELECT
      (date_trunc('day', now() AT TIME ZONE 'Africa/Algiers') AT TIME ZONE 'Africa/Algiers') AS today_start,
      (date_trunc('week', now() AT TIME ZONE 'Africa/Algiers') AT TIME ZONE 'Africa/Algiers') AS week_start,
      (date_trunc('month', now() AT TIME ZONE 'Africa/Algiers') AT TIME ZONE 'Africa/Algiers') AS month_start
  ),
  tick_stats AS (
    SELECT
      t.user_id,
      COALESCE(SUM(t.fnc_awarded) FILTER (WHERE t.tick_minute >= b.today_start), 0)::bigint AS today_watch_fnc,
      COUNT(*) FILTER (WHERE t.tick_minute >= b.today_start)::bigint AS today_watch_minutes,
      COALESCE(SUM(t.fnc_awarded) FILTER (WHERE t.tick_minute >= b.week_start), 0)::bigint AS week_watch_fnc,
      COUNT(*) FILTER (WHERE t.tick_minute >= b.week_start)::bigint AS week_watch_minutes,
      COALESCE(SUM(t.fnc_awarded), 0)::bigint AS month_watch_fnc,
      COUNT(*)::bigint AS month_watch_minutes
    FROM public.fnc_reward_ticks t
    CROSS JOIN bounds b
    WHERE t.tick_minute >= b.month_start
    GROUP BY t.user_id
  ),
  transaction_stats AS (
    SELECT
      tr.user_id,
      COALESCE(SUM(tr.amount) FILTER (
        WHERE tr.created_at >= b.today_start
          AND tr.amount > 0
          AND NOT (tr.type = 'admin_adjustment' AND tr.metadata ? 'redemption_id')
      ), 0)::bigint AS today_other_earned,
      COALESCE(SUM(-tr.amount) FILTER (
        WHERE tr.created_at >= b.today_start AND tr.amount < 0
      ), 0)::bigint AS today_spent,
      COALESCE(SUM(tr.amount) FILTER (
        WHERE tr.created_at >= b.today_start
          AND tr.amount > 0
          AND tr.type = 'admin_adjustment'
          AND tr.metadata ? 'redemption_id'
      ), 0)::bigint AS today_refunded,
      COALESCE(SUM(tr.amount) FILTER (
        WHERE tr.created_at >= b.week_start
          AND tr.amount > 0
          AND NOT (tr.type = 'admin_adjustment' AND tr.metadata ? 'redemption_id')
      ), 0)::bigint AS week_other_earned,
      COALESCE(SUM(-tr.amount) FILTER (
        WHERE tr.created_at >= b.week_start AND tr.amount < 0
      ), 0)::bigint AS week_spent,
      COALESCE(SUM(tr.amount) FILTER (
        WHERE tr.created_at >= b.week_start
          AND tr.amount > 0
          AND tr.type = 'admin_adjustment'
          AND tr.metadata ? 'redemption_id'
      ), 0)::bigint AS week_refunded,
      COALESCE(SUM(tr.amount) FILTER (
        WHERE tr.amount > 0
          AND NOT (tr.type = 'admin_adjustment' AND tr.metadata ? 'redemption_id')
      ), 0)::bigint AS month_other_earned,
      COALESCE(SUM(-tr.amount) FILTER (WHERE tr.amount < 0), 0)::bigint AS month_spent,
      COALESCE(SUM(tr.amount) FILTER (
        WHERE tr.amount > 0
          AND tr.type = 'admin_adjustment'
          AND tr.metadata ? 'redemption_id'
      ), 0)::bigint AS month_refunded
    FROM public.transactions tr
    CROSS JOIN bounds b
    WHERE tr.created_at >= b.month_start
      AND tr.type <> 'watch_xp'
      -- Minute-by-minute watch rewards are counted from fnc_reward_ticks to avoid ledger/tick duplication.
      AND NOT (tr.type = 'watch_fnc' AND tr.source IN ('watch', 'watch_tracking_backfill'))
    GROUP BY tr.user_id
  ),
  lifetime_tx AS (
    SELECT tr.user_id,
      COALESCE(SUM(tr.amount) FILTER (
        WHERE tr.amount > 0
          AND tr.type <> 'watch_xp'
          AND NOT (tr.type = 'admin_adjustment' AND tr.metadata ? 'redemption_id')
      ), 0)::bigint AS lifetime_earned,
      COALESCE(SUM(tr.amount) FILTER (WHERE tr.type <> 'watch_xp'), 0)::bigint AS lifetime_net
    FROM public.transactions tr
    GROUP BY tr.user_id
  ),
  user_rows AS (
    SELECT
      u.id,
      COALESCE(NULLIF(u.twitch_username, ''), 'Unknown viewer') AS username,
      COALESCE(lt.lifetime_earned, 0)::bigint AS lifetime_earned,
      COALESCE(lt.lifetime_net, 0)::bigint AS lifetime_net,
      (COALESCE(u.fnc_points, 0) - COALESCE(lt.lifetime_net, 0))::bigint AS balance_difference,
      COALESCE(u.total_fnc_earned, 0)::bigint AS profile_total_earned,
      (COALESCE(lt.lifetime_earned, 0) - COALESCE(u.total_fnc_earned, 0))::bigint AS ledger_difference,
      COALESCE(u.fnc_points, 0)::bigint AS current_balance,
      COALESCE(ts.today_watch_fnc, 0) + COALESCE(xs.today_other_earned, 0) AS today_earned,
      COALESCE(ts.week_watch_fnc, 0) + COALESCE(xs.week_other_earned, 0) AS week_earned,
      COALESCE(ts.month_watch_fnc, 0) + COALESCE(xs.month_other_earned, 0) AS month_earned,
      COALESCE(ts.today_watch_minutes, 0)::bigint AS today_watch_minutes,
      COALESCE(ts.week_watch_minutes, 0)::bigint AS week_watch_minutes,
      COALESCE(ts.month_watch_minutes, 0)::bigint AS month_watch_minutes,
      COALESCE(xs.today_spent, 0)::bigint AS today_spent,
      COALESCE(xs.week_spent, 0)::bigint AS week_spent,
      COALESCE(xs.month_spent, 0)::bigint AS month_spent,
      COALESCE(xs.today_refunded, 0)::bigint AS today_refunded,
      COALESCE(xs.week_refunded, 0)::bigint AS week_refunded,
      COALESCE(xs.month_refunded, 0)::bigint AS month_refunded,
      COALESCE(u.is_blocked, false) AS is_blocked
    FROM public.users u
    LEFT JOIN tick_stats ts ON ts.user_id = u.id
    LEFT JOIN transaction_stats xs ON xs.user_id = u.id
    LEFT JOIN lifetime_tx lt ON lt.user_id = u.id
    WHERE COALESCE(u.is_test, false) = false
  ),
  flow_rows AS (
    SELECT
      'watch_fnc'::text AS type,
      'watch'::text AS source,
      'twitch'::text AS platform,
      COUNT(*)::bigint AS transaction_count,
      COALESCE(SUM(t.fnc_awarded), 0)::bigint AS total_fnc
    FROM public.fnc_reward_ticks t
    CROSS JOIN bounds b
    WHERE t.tick_minute >= b.month_start
    HAVING COUNT(*) > 0
    UNION ALL
    SELECT
      tr.type,
      COALESCE(tr.source, '—'),
      COALESCE(tr.platform, '—'),
      COUNT(*)::bigint,
      COALESCE(SUM(tr.amount), 0)::bigint
    FROM public.transactions tr
    CROSS JOIN bounds b
    WHERE tr.created_at >= b.month_start
      AND tr.type <> 'watch_xp'
      AND NOT (tr.type = 'watch_fnc' AND tr.source IN ('watch', 'watch_tracking_backfill'))
    GROUP BY tr.type, tr.source, tr.platform
  ),
  summary AS (
    SELECT
      COALESCE(SUM(lifetime_earned), 0)::bigint AS lifetime_earned,
      COALESCE(SUM(lifetime_net), 0)::bigint AS lifetime_net,
      COALESCE(SUM(current_balance), 0)::bigint AS current_balance,
      COALESCE(SUM(today_earned), 0)::bigint AS today_earned,
      COALESCE(SUM(week_earned), 0)::bigint AS week_earned,
      COALESCE(SUM(month_earned), 0)::bigint AS month_earned,
      COALESCE(SUM(today_spent), 0)::bigint AS today_spent,
      COALESCE(SUM(week_spent), 0)::bigint AS week_spent,
      COALESCE(SUM(month_spent), 0)::bigint AS month_spent,
      COALESCE(SUM(today_refunded), 0)::bigint AS today_refunded,
      COALESCE(SUM(week_refunded), 0)::bigint AS week_refunded,
      COALESCE(SUM(month_refunded), 0)::bigint AS month_refunded,
      COALESCE(SUM(today_watch_minutes), 0)::bigint AS today_watch_minutes,
      COALESCE(SUM(week_watch_minutes), 0)::bigint AS week_watch_minutes,
      COALESCE(SUM(month_watch_minutes), 0)::bigint AS month_watch_minutes,
      COUNT(*)::bigint AS total_users,
      COUNT(*) FILTER (WHERE ledger_difference <> 0)::bigint AS profiles_with_counter_difference,
      COUNT(*) FILTER (WHERE balance_difference <> 0)::bigint AS profiles_with_balance_difference,
      COALESCE(SUM(ledger_difference), 0)::bigint AS ledger_counter_delta
    FROM user_rows
  ),
  lifetime_spending AS (
    SELECT
      COALESCE(SUM(r.fnc_spent) FILTER (WHERE r.status IN ('pending', 'approved', 'sent') AND r.refunded_at IS NULL), 0)::bigint AS spent,
      COALESCE(SUM(r.fnc_spent) FILTER (WHERE r.refunded_at IS NOT NULL), 0)::bigint AS refunded,
      COUNT(*) FILTER (
        WHERE r.refunded_at IS NOT NULL
          AND NOT EXISTS (
            SELECT 1 FROM public.transactions tx
            WHERE tx.user_id = r.user_id
              AND tx.type = 'admin_adjustment'
                            AND tx.metadata->>'redemption_id' = r.id::text
              AND tx.amount = r.fnc_spent
          )
      )::bigint AS refunds_missing_ledger,
      COALESCE(SUM(r.fnc_spent) FILTER (
        WHERE r.refunded_at IS NOT NULL
          AND NOT EXISTS (
            SELECT 1 FROM public.transactions tx
            WHERE tx.user_id = r.user_id
              AND tx.type = 'admin_adjustment'
                            AND tx.metadata->>'redemption_id' = r.id::text
              AND tx.amount = r.fnc_spent
          )
      ), 0)::bigint AS refund_missing_amount,
      COALESCE((
        SELECT SUM(tx.amount) FROM public.transactions tx
        WHERE tx.type = 'admin_adjustment' AND tx.metadata ? 'redemption_id'
      ), 0)::bigint AS refund_ledger_total
    FROM public.redemptions r
  )
  SELECT jsonb_build_object(
    'timezone', 'Africa/Algiers',
    'generated_at', now(),
    'summary', (
      SELECT to_jsonb(s) || jsonb_build_object(
        'lifetime_spent', ls.spent,
        'lifetime_refunded', ls.refunded,
        'lifetime_refund_ledger_total', ls.refund_ledger_total,
        'refunds_missing_ledger', ls.refunds_missing_ledger,
        'refund_missing_amount', ls.refund_missing_amount,
        'lifetime_net', s.lifetime_net,
        'balance_gap', s.current_balance - s.lifetime_net,
        'today_net', s.today_earned + s.today_refunded - s.today_spent,
        'week_net', s.week_earned + s.week_refunded - s.week_spent,
        'month_net', s.month_earned + s.month_refunded - s.month_spent
      )
      FROM summary s CROSS JOIN lifetime_spending ls
    ),
    'users', COALESCE((
      SELECT jsonb_agg(to_jsonb(u) ORDER BY u.month_earned DESC, u.lifetime_earned DESC, u.username)
      FROM user_rows u
    ), '[]'::jsonb),
    'flows', COALESCE((
      SELECT jsonb_agg(to_jsonb(f) ORDER BY ABS(f.total_fnc) DESC, f.type, f.source)
      FROM flow_rows f
    ), '[]'::jsonb),
    'refund_gaps', COALESCE((
      SELECT jsonb_agg(jsonb_build_object(
        'username', COALESCE(NULLIF(u.twitch_username, ''), 'Unknown viewer'),
        'fnc', r.fnc_spent,
        'status', r.status,
        'refunded_at', r.refunded_at
      ) ORDER BY r.refunded_at DESC)
      FROM public.redemptions r
      LEFT JOIN public.users u ON u.id = r.user_id
      WHERE r.refunded_at IS NOT NULL
        AND NOT EXISTS (
          SELECT 1 FROM public.transactions tx
          WHERE tx.user_id = r.user_id
            AND tx.type = 'admin_adjustment'
                        AND tx.metadata->>'redemption_id' = r.id::text
            AND tx.amount = r.fnc_spent
        )
    ), '[]'::jsonb)
  ) INTO v_result;

  RETURN v_result;
END;
$function$;

REVOKE ALL ON FUNCTION public.admin_fnc_analytics_v1() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.admin_fnc_analytics_v1() TO authenticated, service_role;
