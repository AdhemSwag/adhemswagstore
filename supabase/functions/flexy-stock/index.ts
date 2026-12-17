import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "https://adhemswag.com",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Content-Type": "application/json",
  "Cache-Control": "public, max-age=15, s-maxage=15, stale-while-revalidate=30"
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "GET") return new Response(JSON.stringify({ ok: false, error: "method_not_allowed" }), { status: 405, headers: cors });

  try {
    const admin = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
      { auth: { persistSession: false, autoRefreshToken: false } }
    );

    const { data: rewards, error: rewardsError } = await admin
      .from("rewards").select("id").eq("active", true).eq("uses_access_codes", true).ilike("name", "%flexy%");
    if (rewardsError) throw new Error("flexy_rewards_read_failed");

    const rewardIds = (rewards || []).map((r: any) => r.id);
    if (!rewardIds.length) return new Response(JSON.stringify({ ok: true, stock: [] }), { headers: cors });

    const { data: codes, error: codesError } = await admin
      .from("reward_access_codes").select("reward_id,operator").in("reward_id", rewardIds)
      .is("assigned_user_id", null).is("assigned_at", null);
    if (codesError) throw new Error("flexy_code_stock_read_failed");

    const counts = new Map<string, number>();
    for (const code of codes || []) {
      const operator = String(code.operator || "").toUpperCase();
      if (!["DJEZZY", "MOBILIS", "OOREDOO"].includes(operator)) continue;
      const key = String(code.reward_id) + ":" + operator;
      counts.set(key, (counts.get(key) || 0) + 1);
    }

    const stock = [...counts.entries()].map(([key, quantity]) => {
      const [reward_id, operator] = key.split(":");
      return { reward_id, operator, quantity };
    });
    return new Response(JSON.stringify({ ok: true, stock }), { headers: cors });
  } catch (error) {
    console.error("[flexy-stock]", String((error as Error)?.message || "stock_read_failed"));
    return new Response(JSON.stringify({ ok: false, error: "stock_unavailable" }), { status: 503, headers: cors });
  }
});