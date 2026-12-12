import fs from "node:fs/promises";
import { generateGroundedJson } from "./lib/gemini.mjs";
import { getElevenLabsUsage, resolveVoiceProfile } from "./lib/elevenlabs.mjs";

const checks = [];
function safeError(error) {
  let message = String(error && error.message ? error.message : error);
  for (const key of [process.env.GEMINI_API_KEY, process.env.ELEVENLABS_API_KEY]) {
    if (key) message = message.split(key).join("[REDACTED]");
  }
  return message.slice(0, 500);
}
async function check(name, operation) {
  try {
    const details = await operation();
    checks.push({ name, status: "PASS", details: details || "OK" });
  } catch (error) {
    checks.push({ name, status: "FAIL", details: safeError(error) });
  }
}
await check("Gemini API key and configured model", async () => {
  const result = await generateGroundedJson("Return exactly: OK", {
    googleSearch: false, temperature: 0, maxOutputTokens: 1024,
    thinkingConfig: { thinkingLevel: "low" },
    system: "Return only the exact word OK."
  });
  if (!result.text) throw new Error("Gemini returned no text. finishReason=" + (result.finishReason || "unknown") + "; model=" + result.model + ".");
  return "Model " + result.model + " responded successfully.";
});
await check("ElevenLabs API key and subscription quota", async () => {
  const usage = await getElevenLabsUsage();
  if (usage.remainingCharacters < 450) throw new Error("ElevenLabs remaining quota is below the 450-character minimum.");
  return "Subscription " + usage.tier + "; remaining " +
    usage.remainingCharacters.toLocaleString("en-US") + " / " +
    usage.characterLimit.toLocaleString("en-US") + " characters.";
});
await check("ElevenLabs configured voice availability", async () => {
  const voice = await resolveVoiceProfile();
  return "Voice '" + voice.voiceName + "' is available; model " + voice.modelId + ".";
});
await check("Sunum ERP demo website", async () => {
  const url = process.env.SUNUM_ERP_BASE_URL || "https://sunumerp.vercel.app";
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error("Demo website returned HTTP " + response.status + ".");
  return "HTTP " + response.status + " from " + url + ".";
});
const lines = [
  "# Sunum ERP automation health check",
  "",
  "Checked at: " + new Date().toISOString(),
  "",
  "| Check | Result | Details |",
  "|---|---|---|",
  ...checks.map((item) => "| " + item.name + " | " + item.status + " | " + item.details.replaceAll("|", "\\|") + " |"),
  "",
  checks.every((item) => item.status === "PASS") ? "**All checks passed.**" : "**One or more checks failed.**",
  ""
].join("\n");
console.log(lines);
await fs.mkdir("out/training", { recursive: true });
await fs.writeFile("out/training/healthcheck-report.md", lines + "\n");
if (process.env.GITHUB_STEP_SUMMARY) await fs.appendFile(process.env.GITHUB_STEP_SUMMARY, lines + "\n");
if (checks.some((item) => item.status !== "PASS")) process.exitCode = 1;
