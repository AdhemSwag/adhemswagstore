--fee354ba9d6e6c19dff237dff0a7fc64aa896ddc19394c55563f58cd253b
Content-Disposition: form-data; name="worker.js"; filename="worker.js"
Content-Type: application/javascript+module

import { DurableObject } from "cloudflare:workers";
const UPSTREAM = "https://lpmocfdfpebcaseffugg.supabase.co/functions/v1/twitch-chat-eventsub";
export class EventRelay extends DurableObject {
  constructor(ctx, env) {
    super(ctx, env);
    this.ctx.blockConcurrencyWhile(async () => {
      this.ctx.storage.sql.exec(`CREATE TABLE IF NOT EXISTS deliveries (event_id TEXT PRIMARY KEY, status TEXT NOT NULL, created_at INTEGER NOT NULL)`);
    });
  }
  async fetch(request) {
    if (request.method !== "POST") return Response.json({ error: "method_not_allowed" }, { status: 405 });
    const eventId = request.headers.get("Twitch-Eventsub-Message-Id") || "";
    const messageType = request.headers.get("Twitch-Eventsub-Message-Type") || "";
    if (!eventId) return Response.json({ error: "missing_event_id" }, { status: 400 });
    const isVerification = messageType === "webhook_callback_verification";
    if (!isVerification) {
      const rows = this.ctx.storage.sql.exec("SELECT status, created_at FROM deliveries WHERE event_id = ?", eventId).toArray();
      if (rows.length && rows[0].status === "delivered") return Response.json({ ok: true, duplicate: true });
      if (rows.length && rows[0].status === "processing" && Date.now() - Number(rows[0].created_at) < 120000) {
        return Response.json({ error: "delivery_in_progress" }, { status: 503 });
      }
      this.ctx.storage.sql.exec("INSERT INTO deliveries(event_id,status,created_at) VALUES(?,?,?) ON CONFLICT(event_id) DO UPDATE SET status=excluded.status, created_at=excluded.created_at", eventId, "processing", Date.now());
    }
    let upstream;
    try { upstream = await fetch(new Request(UPSTREAM, request)); }
    catch {
      if (!isVerification) this.ctx.storage.sql.exec("DELETE FROM deliveries WHERE event_id = ?", eventId);
      return Response.json({ error: "upstream_unavailable" }, { status: 502 });
    }
    if (!isVerification) {
      if (upstream.ok) {
        this.ctx.storage.sql.exec("UPDATE deliveries SET status='delivered', created_at=? WHERE event_id=?", Date.now(), eventId);
        this.ctx.storage.sql.exec("DELETE FROM deliveries WHERE event_id IN (SELECT event_id FROM deliveries ORDER BY created_at DESC LIMIT -1 OFFSET 20000)");
      } else this.ctx.storage.sql.exec("DELETE FROM deliveries WHERE event_id = ?", eventId);
    }
    return new Response(upstream.body, { status: upstream.status, statusText: upstream.statusText, headers: upstream.headers });
  }
}
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/health" && request.method === "GET") return Response.json({ ok: true, service: "adhemswag-twitch-eventsub-relay", durable_object: "bound", upstream: "supabase-eventsub" });
    if (url.pathname !== "/eventsub") return Response.json({ error: "not_found" }, { status: 404 });
    if (request.method !== "POST") return Response.json({ error: "method_not_allowed" }, { status: 405 });
    return env.EVENTS.get(env.EVENTS.idFromName("adhemswag-twitch-eventsub")).fetch(request);
  }
};
--fee354ba9d6e6c19dff237dff0a7fc64aa896ddc19394c55563f58cd253b--