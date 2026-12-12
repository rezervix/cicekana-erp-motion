import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import {
  downloadWhisperModel,
  installWhisperCpp,
  toCaptions,
  transcribe,
} from "@remotion/install-whisper-cpp";

const WHISPER_CPP_VERSION = "1.6.0";
const WHISPER_DIR = path.resolve(process.cwd(), ".whisper-cpp");
const MODEL_DIR = path.join(WHISPER_DIR, "models");
const TRANSCRIPTS_DIR = path.resolve(process.cwd(), "src", "transcripts");

const DEFAULT_CANDIDATES = [
  path.resolve(process.cwd(), "public", "turfirması.mp3"),
  path.resolve(process.cwd(), "public", "audio", "cicekana-erp-v5", "turfirması.mp3"),
];

function resolveInputPath(argPath) {
  if (argPath) {
    const resolved = path.resolve(process.cwd(), argPath);
    if (!fs.existsSync(resolved)) {
      throw new Error(`Ses dosyası bulunamadı: ${resolved}`);
    }
    return resolved;
  }

  for (const candidate of DEFAULT_CANDIDATES) {
    if (fs.existsSync(candidate)) {
      return candidate;
    }
  }

  throw new Error(
    `Varsayılan ses dosyası bulunamadı. Denenen yollar:\n- ${DEFAULT_CANDIDATES.join("\n- ")}`
  );
}

function convertTo16kWav(inputPath, wavPath) {
  execFileSync(
    "ffmpeg",
    ["-y", "-i", inputPath, "-ar", "16000", "-ac", "1", "-c:a", "pcm_s16le", wavPath],
    { stdio: "inherit" }
  );
}

async function main() {
  const args = process.argv.slice(2);
  const positional = args.filter((a) => !a.startsWith("--"));
  const modelFlag = args.find((a) => a.startsWith("--model="));
  const model = modelFlag ? modelFlag.split("=")[1] : "small";

  const inputPath = resolveInputPath(positional[0]);
  const baseName =
    positional[1] ||
    path.basename(inputPath, path.extname(inputPath)).replace(/\s+/g, "-");

  fs.mkdirSync(WHISPER_DIR, { recursive: true });
  fs.mkdirSync(MODEL_DIR, { recursive: true });
  fs.mkdirSync(TRANSCRIPTS_DIR, { recursive: true });

  console.log(`[1/4] Whisper.cpp hazırlanıyor (${WHISPER_CPP_VERSION})...`);
  await installWhisperCpp({
    to: WHISPER_DIR,
    version: WHISPER_CPP_VERSION,
    printOutput: true,
  });

  console.log(`[2/4] Whisper modeli kontrol ediliyor (${model})...`);
  await downloadWhisperModel({
    model,
    folder: MODEL_DIR,
    printOutput: true,
  });

  const tempWavPath = path.join(WHISPER_DIR, `${baseName}-16k.wav`);
  console.log(`[3/4] Ses 16kHz WAV formatına dönüştürülüyor: ${inputPath}`);
  convertTo16kWav(inputPath, tempWavPath);

  console.log(`[4/4] Türkçe transkripsiyon başlatılıyor (language: "tr")...`);
  const whisperOutput = await transcribe({
    inputPath: tempWavPath,
    whisperPath: WHISPER_DIR,
    whisperCppVersion: WHISPER_CPP_VERSION,
    model,
    modelFolder: MODEL_DIR,
    language: "tr",
    tokenLevelTimestamps: true,
    splitOnWord: true,
    printOutput: true,
  });

  const { captions } = toCaptions({ whisperCppOutput: whisperOutput });

  const words = captions.map((c) => ({
    text: c.text,
    startMs: c.startMs,
    endMs: c.endMs,
    confidence: c.confidence,
  }));

  const outputPayload = {
    sourceFile: path.relative(process.cwd(), inputPath).replace(/\\/g, "/"),
    language: "tr",
    model,
    generatedAt: new Date().toISOString(),
    wordCount: words.length,
    words,
    captions,
  };

  const outFile = path.join(TRANSCRIPTS_DIR, `${baseName}.json`);
  fs.writeFileSync(outFile, JSON.stringify(outputPayload, null, 2), "utf8");

  if (fs.existsSync(tempWavPath)) {
    fs.unlinkSync(tempWavPath);
  }

  console.log(`✅ Transkript kaydedildi: ${outFile} (${words.length} kelime/parça)`);
}

main().catch((err) => {
  console.error("❌ Transkripsiyon hatası:", err);
  process.exit(1);
});
