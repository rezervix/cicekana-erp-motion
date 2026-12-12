import fs from "node:fs/promises";
import path from "node:path";
import { ensureDir, requireEnv } from "./common.mjs";

const API = "https://api.elevenlabs.io";
const MODEL_ID = "eleven_v4";
const DEFAULT_VOICE_NAME = "Mustafa Silici - Energetic Commercial";

async function api(pathname, options = {}) {
  const key = requireEnv("ELEVENLABS_API_KEY");
  const response = await fetch(API + pathname, {
    ...options,
    headers: {
      "xi-api-key": key,
      ...(options.headers || {}),
    },
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error("ElevenLabs API " + response.status + ": " + detail.slice(0, 1600));
  }
  return response;
}

export async function getElevenLabsUsage() {
  const response = await api("/v1/user/subscription");
  const data = await response.json();
  const count = Number(data.character_count);
  const limit = Number(data.character_limit);
  if (!Number.isFinite(count) || !Number.isFinite(limit) || limit < count) {
    throw new Error("ElevenLabs did not return a valid character_count/character_limit quota. Refusing to synthesize without a reliable balance.");
  }
  return {
    characterCount: count,
    characterLimit: limit,
    remainingCharacters: limit - count,
    tier: data.tier || "unknown",
    nextResetUnix: data.next_character_count_reset_unix || null,
  };
}

async function findVoiceId() {
  const configured = process.env.ELEVENLABS_VOICE_ID;
  if (configured && configured.trim()) return configured.trim();

  const exactName = process.env.ELEVENLABS_VOICE_NAME || DEFAULT_VOICE_NAME;
  let nextPageToken = null;
  const matches = [];
  let pageCount = 0;

  while (pageCount < 20) {
    const query = new URLSearchParams({ page_size: "100" });
    if (nextPageToken) query.set("next_page_token", nextPageToken);
    const response = await api("/v2/voices?" + query.toString());
    const data = await response.json();
    const voices = Array.isArray(data.voices) ? data.voices : [];

    for (const voice of voices) {
      if (String(voice.name || "").trim().toLocaleLowerCase("tr-TR") === exactName.toLocaleLowerCase("tr-TR")) {
        matches.push(voice);
      }
    }

    if (!data.has_more || !data.next_page_token || voices.length === 0) break;
    nextPageToken = data.next_page_token;
    pageCount++;
  }

  if (matches.length === 0) {
    throw new Error("Could not find the exact ElevenLabs voice named '" + exactName + "'. Add its Voice ID as the ELEVENLABS_VOICE_ID GitHub secret after checking your account.");
  }
  if (matches.length > 1) {
    throw new Error("More than one exact ElevenLabs voice matched '" + exactName + "'. Set ELEVENLABS_VOICE_ID explicitly to avoid using the wrong voice.");
  }
  return matches[0].voice_id;
}

async function getVoiceSettings(voiceId) {
  const response = await api("/v1/voices/" + encodeURIComponent(voiceId) + "/settings");
  return response.json();
}

export async function resolveVoiceProfile() {
  const voiceId = await findVoiceId();
  const existing = await getVoiceSettings(voiceId);
  return {
    voiceId,
    voiceName: process.env.ELEVENLABS_VOICE_NAME || DEFAULT_VOICE_NAME,
    modelId: MODEL_ID,
    voiceSettings: {
      stability: 0.50,
      similarity_boost: 0.75,
      ...(typeof existing.clone_strength === "number" ? { clone_strength: 0.25 } : {}),
    },
    cloneStrengthSupported: typeof existing.clone_strength === "number",
  };
}

export async function preflightCharacters(texts) {
  const required = texts.reduce((sum, text) => sum + String(text || "").length, 0);
  const usage = await getElevenLabsUsage();
  if (required > usage.remainingCharacters) {
    throw new Error(
      "ElevenLabs quota is insufficient. Required " + required +
      " characters; remaining " + usage.remainingCharacters +
      ". No audio was generated. Shorten scripts or wait for the quota reset/top-up."
    );
  }
  return { requiredCharacters: required, ...usage };
}

export async function synthesizeSpeech(text, outputFile, voiceProfile) {
  const response = await api(
    "/v1/text-to-speech/" + encodeURIComponent(voiceProfile.voiceId) + "?output_format=mp3_44100_128",
    {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "audio/mpeg" },
      body: JSON.stringify({
        text,
        model_id: voiceProfile.modelId || MODEL_ID,
        voice_settings: voiceProfile.voiceSettings,
      }),
    }
  );
  await ensureDir(path.dirname(outputFile));
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes.byteLength < 1024) throw new Error("ElevenLabs returned an unexpectedly small audio file.");
  await fs.writeFile(outputFile, bytes);
  return { outputFile, bytes: bytes.byteLength, characters: String(text).length };
}
