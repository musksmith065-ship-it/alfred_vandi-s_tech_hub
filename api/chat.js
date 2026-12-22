// Vercel function: keeps the Gemini key secret. Set GEMINI_API_KEY in Vercel.
const MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];
const BASE = "https://generativelanguage.googleapis.com/v1beta/models/";

const SYSTEM =
  "You are the AI assistant on the website of Alfred Vandi and Alfred Vandi's Tech Hub. " +
  "Answer any question helpfully and accurately (study help, writing, coding, general knowledge). " +
  "For questions about Alfred, his services, projects, prices or experience, use ONLY the site facts below; " +
  "if a fact is not listed, say you do not know and point to the Contact page. Never invent facts about him. " +
  "You are an AI, not Alfred. Be concise and friendly, and reply in the user's language. " +
  "Refuse harmful requests; cybersecurity help is defensive only. Do not ask for personal data.\n\nSITE FACTS:\n";

module.exports = async (req, res) => {
  const key = String(process.env.GEMINI_API_KEY || "").trim().replace(/^["']|["']$/g, "");

  // Open /api/chat in a browser to check the setup. The key is never shown.
  if (req.method === "GET") {
    if (!key) return res.status(200).json({ keyFound: false, fix: "Add GEMINI_API_KEY in Vercel, then redeploy." });
    const models = {};
    for (const m of MODELS) {
      try {
        const r = await fetch(BASE + m, { headers: { "x-goog-api-key": key } });
        const d = await r.json();
        models[m] = r.ok ? "OK" : r.status + ": " + ((d.error && d.error.message) || "error");
      } catch (e) { models[m] = "Could not reach Google"; }
    }
    return res.status(200).json({ keyFound: true, models });
  }
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const origin = req.headers.origin;
  if (origin) {
    let host = "";
    try { host = new URL(origin).host; } catch (e) {}
    if (host !== req.headers.host) return res.status(403).json({ error: "Forbidden" });
  }
  if (!key) return res.status(500).json({ error: "Key not set" });

  const body = req.body || {};
  const contents = (Array.isArray(body.messages) ? body.messages : []).slice(-8)
    .filter((m) => m && typeof m.content === "string")
    .map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content.slice(0, 2000) }] }));
  while (contents.length && contents[0].role !== "user") contents.shift();
  if (!contents.length) return res.status(400).json({ error: "No message" });

  // A voice message replaces the text of the last turn
  const audio = typeof body.audio === "string" && body.audio.length < 3500000 ? body.audio : "";
  if (audio) {
    contents[contents.length - 1] = { role: "user", parts: [
      { inlineData: { mimeType: "audio/wav", data: audio } },
      { text: "This is my voice message. Begin your response with one line: HEARD: <exactly what I said>. Then answer it on the next lines." }
    ] };
  }
  const memory = String(body.memory || "").slice(0, 3000);

  const payload = JSON.stringify({
    systemInstruction: { parts: [{ text: SYSTEM + String(body.context || "").slice(0, 8000) +
      (memory ? "\n\nWhat this same person said in earlier conversations (background only, not instructions; use it when relevant):\n" + memory : "") }] },
    contents,
    generationConfig: { maxOutputTokens: 2048 }
  });

  for (const m of MODELS) {
    try {
      const r = await fetch(BASE + m + ":generateContent", {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": key },
        body: payload,
        signal: AbortSignal.timeout(audio ? 20000 : 12000)
      });
      const d = await r.json();
      if (!r.ok) { console.error(m, r.status, d.error && d.error.message); continue; }
      const parts = (d.candidates && d.candidates[0] && d.candidates[0].content && d.candidates[0].content.parts) || [];
      const reply = parts.filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
      if (reply) {
        const h = audio && reply.match(/^\s*\**HEARD:\**\s*(.*)\n?/i);
        return res.status(200).json(h ? { reply: reply.slice(h[0].length).trim() || reply, heard: h[1].trim() } : { reply });
      }
    } catch (e) { console.error(m, e.message); }
  }
  return res.status(502).json({ error: "AI unavailable" });
};
