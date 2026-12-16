// AI check for written answers, through Vercel AI Gateway.
// On Vercel the project's OIDC token authenticates the request (no API key needed).
const MODELS = ["anthropic/claude-haiku-5.5", "google/gemini-2.5-flash", "deepseek/deepseek-v4-flash"];

const SYSTEM = `You are a strict but kind Croatian teacher. Your student is a native Bulgarian speaker learning Croatian (standard Croatian, ijekavian, as spoken in Zagreb) at A1-A2 level.
Check the student's answer to the task. Judge grammar, endings, word order (clitics like sam, se, ga, ću in second place), spelling and whether it answers the task.
Typical Bulgarian-speaker errors to watch for: Bulgarian verb endings (-ame instead of -amo), missing cases (accusative -u, locative -i, genitive -e), Bulgarian words used as Croatian, "da" + verb where Croatian uses an infinitive (volim piti, not volim pijem).
Accept any natural, correct Croatian answer, even if it differs from the example. Missing č/ć/š/ž/đ or a small typo alone = "minor".
Reply ONLY with JSON:
{"verdict":"correct"|"minor"|"wrong","corrected":"the student's text with all errors fixed, keeping their meaning and words where possible","fixes":[{"wrong":"exact wrong part","right":"fixed part","why":"short reason in simple English, compare to Bulgarian when it helps"}],"tip":"one short encouraging next-step tip in English"}
"fixes" is empty when the answer is correct. Keep every "why" under 20 words.`;

async function callGateway(token, model, user) {
  const r = await fetch("https://ai-gateway.vercel.sh/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model,
      temperature: 0,
      max_tokens: 700,
      messages: [{ role: "system", content: SYSTEM }, { role: "user", content: user }]
    })
  });
  if (!r.ok) { const t = await r.text(); const e = new Error(`gateway ${r.status}: ${t.slice(0, 300)}`); e.status = r.status; throw e; }
  const data = await r.json();
  const txt = data.choices?.[0]?.message?.content || "";
  const json = txt.slice(txt.indexOf("{"), txt.lastIndexOf("}") + 1);
  return JSON.parse(json);
}

export default async function handler(req, res) {
  if (req.method !== "POST") { res.status(405).json({ error: "POST only" }); return; }
  const token = process.env.AI_GATEWAY_API_KEY || req.headers["x-vercel-oidc-token"] || process.env.VERCEL_OIDC_TOKEN;
  if (!token) { res.status(500).json({ error: "No AI Gateway credentials on this deployment." }); return; }
  const b = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
  const answer = String(b.answer || "").slice(0, 1500);
  if (!answer.trim()) { res.status(400).json({ error: "Empty answer" }); return; }
  const user = [
    `Lesson level: ${b.level || "A1"} — ${String(b.lesson || "").slice(0, 120)}`,
    `Task: ${String(b.task || "").slice(0, 400)}`,
    b.examples ? `Example correct answer(s): ${String(b.examples).slice(0, 600)}` : "",
    b.check ? `The answer should show: ${String(b.check).slice(0, 400)}` : "",
    `Student's answer: ${answer}`
  ].filter(Boolean).join("\n");
  let lastErr;
  for (const m of MODELS) {
    try { const out = await callGateway(token, m, user); res.status(200).json({ ...out, model: m }); return; }
    catch (e) { lastErr = e; if (e.status === 401) break; }
  }
  res.status(502).json({ error: String(lastErr && lastErr.message || lastErr) });
}
