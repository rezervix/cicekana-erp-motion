import fs from "node:fs/promises";
import path from "node:path";
import { spawn } from "node:child_process";

export const ROOT = process.cwd();
export const CONFIG_PATH = path.join(ROOT, "content-system/config/production.json");
export const CLAIMS_PATH = path.join(ROOT, "content-system/knowledge/product-claims.json");

export async function readJson(file) {
  return JSON.parse(await fs.readFile(file, "utf8"));
}

export async function writeJson(file, value) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, JSON.stringify(value, null, 2) + "\n", "utf8");
}

export async function ensureDir(dir) {
  await fs.mkdir(dir, { recursive: true });
  return dir;
}

export function requireEnv(name) {
  const value = process.env[name];
  if (!value || !value.trim()) throw new Error("Required GitHub secret/environment variable is missing: " + name);
  return value.trim();
}

export async function run(command, args, options = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, {
      cwd: options.cwd || ROOT,
      env: process.env,
      stdio: options.stdio || "inherit",
      shell: process.platform === "win32",
    });
    let output = "";
    if (child.stdout) child.stdout.on("data", (d) => { output += d.toString(); });
    if (child.stderr) child.stderr.on("data", (d) => { output += d.toString(); });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code === 0) resolve(output);
      else reject(new Error("Command failed (" + code + "): " + command + " " + args.join(" ") + "\n" + output.slice(-8000)));
    });
  });
}

export async function ffprobe(file) {
  const raw = await run("ffprobe", [
    "-v", "error",
    "-show_entries", "format=duration,size",
    "-show_entries", "stream=codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels",
    "-of", "json",
    file,
  ], { stdio: ["ignore", "pipe", "pipe"] });
  return JSON.parse(raw);
}

export async function durationSeconds(file) {
  const data = await ffprobe(file);
  const duration = Number(data.format && data.format.duration);
  if (!Number.isFinite(duration) || duration <= 0) throw new Error("Could not read media duration: " + file);
  return duration;
}

export function dateInTimezone(timeZone = "Europe/Istanbul", date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(date);
  const take = (type) => {
    const part = parts.find((item) => item.type === type);
    return part ? part.value : "";
  };
  return take("year") + "-" + take("month") + "-" + take("day");
}

export function nowIsoInTimezone(timeZone = "Europe/Istanbul") {
  return new Intl.DateTimeFormat("sv-SE", {
    timeZone, year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit",
    hourCycle: "h23",
  }).format(new Date()).replace(" ", "T");
}

export async function loadProductionConfig() {
  return readJson(CONFIG_PATH);
}

export async function loadProductClaims() {
  return readJson(CLAIMS_PATH);
}

export function safeSlug(value) {
  return String(value).normalize("NFKD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 70) || "content";
}

export function parseJsonFromModel(text) {
  let value = String(text || "").trim();
  const fence = String.fromCharCode(96).repeat(3);
  if (value.startsWith(fence)) {
    value = value.slice(fence.length).replace(/^json\s*/i, "");
    const endFence = value.lastIndexOf(fence);
    if (endFence >= 0) value = value.slice(0, endFence);
  }
  try { return JSON.parse(value); } catch {
    const start = value.indexOf("{");
    const end = value.lastIndexOf("}");
    if (start >= 0 && end > start) return JSON.parse(value.slice(start, end + 1));
    throw new Error("The AI response did not contain valid JSON.");
  }
}

export function assert(condition, message) {
  if (!condition) throw new Error(message);
}
