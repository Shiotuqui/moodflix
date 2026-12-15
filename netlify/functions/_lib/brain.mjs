// Calls the right brain for an agent: Claude when ANTHROPIC_API_KEY is set, otherwise free Gemini.

const CLAUDE_MODELS = { opus: "claude-opus-5-5", sonnet: "claude-sonnet-5-5", haiku: "claude-haiku-5-5" };

export async function think(args) {
  if (process.env.ANTHROPIC_API_KEY) {
    try {
      return await thinkClaude(args);
    } catch (e) {
      // Bad/expired key or Claude outage: fall back to free Gemini so the console keeps working.
      if (!process.env.GEMINI_API_KEY) throw e;
    }
  }
  return thinkGemini(args);
}

async function thinkClaude({ model, system, messages }) {
  {
    const id = CLAUDE_MODELS[model] || CLAUDE_MODELS.sonnet;
    const r = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
        "content-type": "application/json",
      },
      body: JSON.stringify({ model: id, max_tokens: 2000, system, messages }),
    });
    if (!r.ok) throw new Error(`Claude API ${r.status}: ${(await r.text()).slice(0, 200)}`);
    const d = await r.json();
    return { text: d.content?.filter((c) => c.type === "text").map((c) => c.text).join("") || "", brain: id };
  }
}

async function thinkGemini({ model, system, messages, json = false }) {
  if (!process.env.GEMINI_API_KEY) throw new Error("No AI key configured (GEMINI_API_KEY or ANTHROPIC_API_KEY)");
  const gm = process.env.GEMINI_MODEL || "gemini-flash-lite-latest"; // fast: minimal thinking by default
  const body = JSON.stringify({
    systemInstruction: { parts: [{ text: system }] },
    contents: messages.map((m) => ({ role: m.role === "assistant" ? "model" : "user", parts: [{ text: m.content }] })),
    generationConfig: { temperature: 0.5, ...(json ? { responseMimeType: "application/json" } : {}) },
  });
  // Overloaded (503), rate-limited (429) or missing (404) model → try the next one.
  const models = [...new Set([gm, "gemini-flash-lite-latest", "gemini-flash-latest"])];
  let last = "";
  for (const m of models) {
    let r;
    try {
      r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`, {
        method: "POST",
        headers: { "x-goog-api-key": process.env.GEMINI_API_KEY, "content-type": "application/json" },
        body,
        signal: AbortSignal.timeout(20000),
      });
    } catch { last = `${m} timed out`; continue; }
    if (r.ok) {
      const d = await r.json();
      return { text: d.candidates?.[0]?.content?.parts?.map((p) => p.text).join("") || "", brain: `${m} (Gemini, stands in for ${model})` };
    }
    last = `${r.status}`;
    if (![404, 429, 500, 503].includes(r.status)) throw new Error(`Gemini API ${r.status}: ${(await r.text()).slice(0, 200)}`);
  }
  throw new Error(`Gemini is busy right now (${last}). Please try again in a minute.`);
}
