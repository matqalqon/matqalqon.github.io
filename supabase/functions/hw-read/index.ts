// hw-read: reads homework tasks (the teacher's upload) or a student's handwritten answers from pictures or a PDF,
// with Claude, and returns them as text with LaTeX. Deploy once (docs/ACCOUNTS.md → Homework):
//   supabase functions deploy hw-read
//   supabase secrets set ANTHROPIC_API_KEY=...        (never in the repo)
// The caller's own sign-in is used to download the files, so the storage rules of supabase/schema.sql decide
// what each person may have read. Until this function is deployed the app falls back to typing the tasks by hand.
import Anthropic from "npm:@anthropic-ai/sdk";
import { createClient } from "npm:@supabase/supabase-js@2";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const json = (b: unknown, status = 200) => new Response(JSON.stringify(b), { status, headers: { ...CORS, "Content-Type": "application/json" } });

const SCHEMA = {
  type: "object",
  properties: {
    items: {
      type: "array",
      items: {
        type: "object",
        properties: { n: { type: "integer" }, text: { type: "string" }, unsure: { type: "string" } },
        required: ["n", "text", "unsure"],
        additionalProperties: false,
      },
    },
    note: { type: "string" },
  },
  required: ["items", "note"],
  additionalProperties: false,
};

const SYSTEM = `You read university homework for MatQalqon (maths, biology, history; Uzbek in Latin script, Russian or English).
Copy exactly what is written: do not solve, correct, translate or add anything. Keep the language and the numbering of the page.
Write formulas in LaTeX between $…$ (display formulas between $$…$$), the way a maths teacher writes them: powers as ^{…}, fractions as \\frac, roots as \\sqrt, never programmer syntax.
One item per task (or per answer). In "unsure" name any word or symbol you could not read clearly, else leave it empty.
In "note" say in one short sentence, in the language of the page, if pages were unreadable or missing; else leave it empty.`;

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: CORS });
  try {
    const auth = req.headers.get("Authorization") || "";
    const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_ANON_KEY")!, { global: { headers: { Authorization: auth } } });
    const { data: who } = await sb.auth.getUser();
    if (!who?.user) return json({ error: "sign in first" }, 401);
    const body = await req.json();
    const paths: string[] = (body.paths || []).slice(0, 12);
    const kind = body.kind === "answers" ? "answers" : "tasks";
    if (!paths.length) return json({ error: "no files" }, 400);

    const content: Anthropic.ContentBlockParam[] = [];
    for (const p of paths) {
      const { data, error } = await sb.storage.from("homework").download(p);
      if (error || !data) return json({ error: "cannot read " + p }, 403);
      const b64 = btoa(Array.from(new Uint8Array(await data.arrayBuffer()), (c) => String.fromCharCode(c)).join(""));
      const t = data.type || (p.endsWith(".pdf") ? "application/pdf" : "image/jpeg");
      if (t === "application/pdf") content.push({ type: "document", source: { type: "base64", media_type: "application/pdf", data: b64 } });
      else content.push({ type: "image", source: { type: "base64", media_type: t as "image/jpeg" | "image/png" | "image/webp" | "image/gif", data: b64 } });
    }
    let ask = kind === "tasks"
      ? "These are the homework tasks the teacher wrote. List every task."
      : "These are a student's handwritten answers. Copy each answer under the number of the task it answers." +
        (body.tasks ? "\nThe tasks were:\n" + JSON.stringify(body.tasks).slice(0, 8000) : "");
    // remarks: what the teacher (or the student) said was read wrongly last time; read the pages again with them in mind
    if (body.remarks) ask += "\nLast time the reading had mistakes. The person checking it wrote:\n" + String(body.remarks).slice(0, 2000) +
      (body.previous ? "\nThe earlier reading was:\n" + JSON.stringify(body.previous).slice(0, 8000) : "");
    content.push({ type: "text", text: ask });

    const client = new Anthropic({ apiKey: Deno.env.get("ANTHROPIC_API_KEY") });
    const stream = client.beta.messages.stream({
      model: "claude-opus-5-6",
      max_tokens: 32000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      thinking: { type: "adaptive" },
      output_config: { effort: "medium", format: { type: "json_schema", schema: SCHEMA } },
      system: SYSTEM,
      messages: [{ role: "user", content }],
    } as any);
    const msg = await stream.finalMessage();
    if (msg.stop_reason !== "end_turn") return json({ error: "not read (" + msg.stop_reason + ")" }, 502);
    const text = msg.content.filter((b: any) => b.type === "text").map((b: any) => b.text).join("");
    return json(JSON.parse(text));
  } catch (e) {
    if (e instanceof Anthropic.APIError) return json({ error: "AI: " + e.message }, 502);
    return json({ error: String((e as Error).message || e) }, 500);
  }
});
