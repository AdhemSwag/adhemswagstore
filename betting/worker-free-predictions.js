// Prepared Cloudflare Worker v6 for the free-predictions-only release.
// Deployment is intentionally separate from the production Worker until auth/RLS and live HTTP checks pass.
const SUPABASE_ANON_KEY = "sb_publishable_vNkDqYd81b2krZAisUhb2g_c_uwyvRp";
const JSON_HEADERS = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" };
const CORS = { "access-control-allow-origin": "https://adhemswag.com", "access-control-allow-methods": "GET, POST, OPTIONS", "access-control-allow-headers": "authorization, content-type", "vary": "Origin" };
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { ...JSON_HEADERS, ...CORS } });
async function getViewer(request) {
  const authorization = request.headers.get("authorization") || "";
  if (!/^Bearer\\s+[^\\s]+$/i.test(authorization) || authorization.length > 4096) return { error: "unauthorized", status: 401 };
  try {
    const authResponse = await fetch("https://lpmocfdfpebcaseffugg.supabase.co/auth/v1/user", { headers: { apikey: SUPABASE_ANON_KEY, authorization }, signal: AbortSignal.timeout(8000) });
    if (!authResponse.ok) return { error: "unauthorized", status: 401 };
    const user = await authResponse.json();
    if (!user?.id || !/^[0-9a-f-]{36}$/i.test(user.id)) return { error: "unauthorized", status: 401 };
    const profileResponse = await fetch(`https://lpmocfdfpebcaseffugg.supabase.co/rest/v1/users?id=eq.${encodeURIComponent(user.id)}&select=id,profile_complete,is_blocked&limit=1`, { headers: { apikey: SUPABASE_ANON_KEY, authorization }, signal: AbortSignal.timeout(8000) });
    if (!profileResponse.ok) return { error: "profile_check_unavailable", status: 503 };
    const [profile] = await profileResponse.json();
    if (!profile || profile.profile_complete !== true || profile.is_blocked === true) return { error: "profile_not_eligible", status: 403 };
    return { id: user.id };
  } catch { return { error: "auth_unavailable", status: 503 }; }
}
export default { async fetch(request, env) {
  const url = new URL(request.url);
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS });
  if (url.pathname === "/api/public/events" && request.method === "GET") {
    const result = await env.BETTING_DB.prepare("SELECT id,slug,title,status,starts_at,ends_at FROM events WHERE status IN ('upcoming','open','live','completed') ORDER BY COALESCE(starts_at,created_at) DESC LIMIT 100").all();
    return json({ ok: true, events: result.results || [], free_predictions_enabled: true, betting_enabled: false });
  }
  if (url.pathname === "/api/public/matches" && request.method === "GET") {
    const eventId = url.searchParams.get("event_id");
    if (!eventId || eventId.length > 80) return json({ ok: false, error: "invalid_event_id" }, 400);
    const result = await env.BETTING_DB.prepare("SELECT m.id,m.event_id,m.match_code,m.team_a,m.team_b,m.team_a_logo_url,m.team_b_logo_url,m.starts_at,m.lock_at,m.status,m.score_a,m.score_b,m.winner_team,m.display_order FROM matches m JOIN events e ON e.id=m.event_id WHERE m.event_id=? AND e.status IN ('upcoming','open','live','completed') ORDER BY m.display_order,m.starts_at LIMIT 200").bind(eventId).all();
    return json({ ok: true, matches: result.results || [], free_predictions_enabled: true, betting_enabled: false });
  }
  if (url.pathname === "/api/predictions" && (request.method === "GET" || request.method === "POST")) {
    const viewer = await getViewer(request);
    if (viewer.error) return json({ ok: false, error: viewer.error }, viewer.status);
    if (request.method === "GET") {
      const result = await env.BETTING_DB.prepare("SELECT p.id,p.match_id,p.selected_team,p.status,p.created_at,p.updated_at,m.team_a,m.team_b,m.starts_at,m.lock_at,m.status AS match_status FROM free_predictions p JOIN matches m ON m.id=p.match_id WHERE p.user_id=? AND p.status='submitted' ORDER BY m.starts_at DESC LIMIT 200").bind(viewer.id).all();
      return json({ ok: true, predictions: result.results || [] });
    }
    let body; try { const raw = await request.text(); if (raw.length > 4096) return json({ ok: false, error: "payload_too_large" }, 413); body = JSON.parse(raw); } catch { return json({ ok: false, error: "invalid_json" }, 400); }
    const matchId = typeof body?.match_id === "string" ? body.match_id.trim() : "";
    const team = typeof body?.selected_team === "string" ? body.selected_team.trim() : "";
    if (!matchId || matchId.length > 80 || !team || team.length > 80) return json({ ok: false, error: "invalid_prediction" }, 400);
    const match = await env.BETTING_DB.prepare("SELECT m.id,m.team_a,m.team_b,m.lock_at,m.status,e.status AS event_status FROM matches m JOIN events e ON e.id=m.event_id WHERE m.id=? LIMIT 1").bind(matchId).first();
    if (!match) return json({ ok: false, error: "match_not_found" }, 404);
    if (match.status !== "scheduled" || match.event_status !== "open" || Date.parse(match.lock_at) <= Date.now()) return json({ ok: false, error: "predictions_closed" }, 409);
    if (team !== match.team_a && team !== match.team_b) return json({ ok: false, error: "invalid_team" }, 400);
    const now = new Date().toISOString();
    await env.BETTING_DB.prepare("INSERT INTO free_predictions(id,match_id,user_id,selected_team,status,created_at,updated_at) VALUES(?,?,?,?,'submitted',?,?) ON CONFLICT(match_id,user_id) DO UPDATE SET selected_team=excluded.selected_team,updated_at=excluded.updated_at WHERE free_predictions.status='submitted'").bind(crypto.randomUUID(), matchId, viewer.id, team, now, now).run();
    const saved = await env.BETTING_DB.prepare("SELECT id,match_id,selected_team,status,created_at,updated_at FROM free_predictions WHERE match_id=? AND user_id=?").bind(matchId, viewer.id).first();
    if (!saved || saved.selected_team !== team) return json({ ok: false, error: "prediction_not_saved" }, 409);
    return json({ ok: true, prediction: saved, free: true, fnc_used: 0 });
  }
  if (url.pathname.startsWith("/api/bets") || url.pathname.startsWith("/api/settlements")) return json({ ok: false, error: "paid_betting_disabled" }, 503);
  return json({ ok: false, error: "not_found" }, 404);
} };
