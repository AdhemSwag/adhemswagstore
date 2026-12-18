const UPSTREAM = "https://lpmocfdfpebcaseffugg.supabase.co/functions/v1/twitch-live-status";
const TTL_SECONDS = 60;
const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Content-Type": "application/json; charset=utf-8"
};

addEventListener("fetch", event => {
  event.respondWith(handle(event.request, event));
});

async function handle(request, event) {
  if (request.method === "OPTIONS") return new Response(null, {status:204, headers:CORS});
  if (request.method !== "GET") {
    return new Response(JSON.stringify({ok:false,error:"method_not_allowed"}), {status:405,headers:CORS});
  }
  const cache = caches.default;
  const key = new Request("https://adhemswag-cache.internal/twitch-live-status");
  const cached = await cache.match(key);
  if (cached) return cached;

  try {
    const upstream = await fetch(UPSTREAM, {headers:{Accept:"application/json"}});
    const body = await upstream.text();
    const headers = new Headers(CORS);
    headers.set("X-AdhemSwag-Cache","MISS");
    headers.set("Cache-Control", upstream.ok ? "public, max-age="+TTL_SECONDS : "no-store");
    const response = new Response(body,{status:upstream.status,headers});
    if (upstream.ok) event.waitUntil(cache.put(key,response.clone()));
    return response;
  } catch (_) {
    return new Response(JSON.stringify({ok:false,live:null,state:"checking",error:"upstream_unavailable"}),{status:503,headers:CORS});
  }
}
