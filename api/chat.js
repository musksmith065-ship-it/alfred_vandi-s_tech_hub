const MODEL = "gemini-3.8-flash";

const SYSTEM =
  "You are the AI assistant on the website of Alfred Vandi and Alfred Vandi's Tech Hub. " +
  "Answer any question helpfully and accurately (study help, writing, coding, general knowledge). " +
  "For questions about Alfred, his services, projects, prices or experience, use ONLY the site facts below; " +
  "if a fact is not listed, say you do not know and point to the Contact page. Never invent facts about him. " +
  "You are an AI, not Alfred. Be concise and friendly, and reply in the user's language. " +
  "Refuse harmful requests; cybersecurity help is defensive only. Do not ask for personal data.\n\nSITE FACTS:\n";

module.exports = async (req, res) => {
  if (req.method !== "POST") return res.status(405).json({ error: "POST only" });

  const origin = req.headers.origin;
  if (origin) {
    let host = "";
    try { host = new URL(origin).host; } catch (e) {}
    if (host !== req.headers.host) return res.status(403).json({ error: "Forbidden" });
  }
  if (!process.env.GEMINI_API_KEY) return res.status(500).json({ error: "Key not set" });

  const body = req.body || {};
  const contents = (Array.isArray(body.messages) ? body.messages : [])
    .slice(-8)
    .filter((m) => m && typeof m.content === "string")
    .map((m) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content.slice(0, 2000) }]
    }));
  if (!contents.length) return res.status(400).json({ error: "No message" });

  try {
    const r = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM + String(body.context || "").slice(0, 8000) }] },
          contents,
          generationConfig: { maxOutputTokens: 2048 }
        })
      }
    );
    const d = await r.json();
    if (!r.ok) {
      console.error(r.status, d.error && d.error.message);
      return res.status(502).json({ error: "AI unavailable" });
    }
    const parts = (d.candidates && d.candidates[0] && d.candidates[0].content &&
      d.candidates[0].content.parts) || [];
    const reply = parts.filter((p) => !p.thought).map((p) => p.text || "").join("").trim();
    return res.status(200).json({ reply });
  } catch (e) {
    console.error(e.message);
    return res.status(502).json({ error: "AI unavailable" });
  }
};
