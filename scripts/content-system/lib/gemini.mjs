import { requireEnv } from "./common.mjs";

const API = "https://generativelanguage.googleapis.com/v1beta/models/";

export async function generateGroundedJson(prompt, options = {}) {
  const model = options.model || process.env.GEMINI_MODEL || "gemini-3.8-flash";
  const key = requireEnv("GEMINI_API_KEY");
  const response = await fetch(API + encodeURIComponent(model) + ":generateContent", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: options.system || "You are a rigorous Turkish B2B SaaS market research and creative strategy analyst. Use current evidence, distinguish fact from inference, and never invent product capabilities." }]
      },
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      tools: options.googleSearch === false ? undefined : [{ google_search: {} }],
      generationConfig: {
        temperature: options.temperature === undefined ? 0.35 : options.temperature,
        maxOutputTokens: options.maxOutputTokens || 8192,
        thinkingConfig: options.thinkingConfig || undefined,
      },
    }),
  });

  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const message = body.error && body.error.message ? body.error.message : JSON.stringify(body);
    throw new Error("Gemini API " + response.status + ": " + String(message).slice(0, 2000));
  }

  const candidates = Array.isArray(body.candidates) ? body.candidates : [];
  const parts = candidates[0] && candidates[0].content && Array.isArray(candidates[0].content.parts)
    ? candidates[0].content.parts
    : [];
  const text = parts.map((part) => part.text || "").join("").trim();
  if (!text) throw new Error("Gemini returned no text candidate. Check quota, model access, and safety feedback.");

  const grounding = candidates[0] && candidates[0].groundingMetadata ? candidates[0].groundingMetadata : {};
  const chunks = Array.isArray(grounding.groundingChunks) ? grounding.groundingChunks : [];
  const sources = chunks.map((chunk) => {
    const web = chunk.web || {};
    return { title: web.title || "", url: web.uri || "" };
  }).filter((source) => source.url);

  return {
    model,
    text,
    sources,
    searchQueries: grounding.webSearchQueries || [],
    usage: body.usageMetadata || {},
    finishReason: candidates[0] && candidates[0].finishReason ? candidates[0].finishReason : null,
  };
}
