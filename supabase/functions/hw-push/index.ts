// hw-push: when a teacher posts a homework, sends a notification to the phones of the class's students that turned
// notifications on (table push_subs, Web Push). Deploy once (docs/ACCOUNTS.md → Homework):
//   npx web-push generate-vapid-keys                    (the public key goes into settings/config.js as vapidPublicKey)
//   supabase secrets set VAPID_PUBLIC_KEY=... VAPID_PRIVATE_KEY=... VAPID_SUBJECT=mailto:<the teacher's address>
//   supabase functions deploy hw-push
// Only a teacher of the homework's class can trigger it; the service key reads the students' subscriptions.
import webpush from "npm:web-push@3";
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = { "Access-Control-Allow-Origin": "*", "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type", "Access-Control-Allow-Methods": "POST, OPTIONS" };
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const url = Deno.env.get("SUPABASE_URL")!;
    const asUser = createClient(url, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: req.headers.get("Authorization") || "" } } });
    const { homework_id } = await req.json();
    // read with the caller's own rights: only a teacher of the class sees a homework this way before students do
    const { data: hw } = await asUser.from("homeworks").select("id,class_id,title,status").eq("id", homework_id).maybeSingle();
    if (!hw || hw.status !== "posted") return json({ error: "no such posted homework" }, 404);
    const { data: role } = await asUser.rpc("class_role", { c: hw.class_id });
    if (role !== "teacher") return json({ error: "only a teacher of this class" }, 403);

    const admin = createClient(url, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
    const { data: mem } = await admin.from("class_members").select("user_id").eq("class_id", hw.class_id).eq("role", "student");
    const ids = (mem || []).map((m) => m.user_id);
    if (!ids.length) return json({ sent: 0 });
    const { data: subs } = await admin.from("push_subs").select("endpoint,sub").in("user_id", ids);
    webpush.setVapidDetails(Deno.env.get("VAPID_SUBJECT")!, Deno.env.get("VAPID_PUBLIC_KEY")!, Deno.env.get("VAPID_PRIVATE_KEY")!);
    const payload = JSON.stringify({ title: "MatQalqon", body: "📚 " + hw.title, url: "homework.html" });
    let sent = 0;
    for (const s of subs || []) {
      try { await webpush.sendNotification(s.sub, payload); sent++; }
      catch (e) { if ([404, 410].includes((e as { statusCode?: number }).statusCode || 0)) await admin.from("push_subs").delete().eq("endpoint", s.endpoint); }
    }
    return json({ sent });
  } catch (e) {
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
