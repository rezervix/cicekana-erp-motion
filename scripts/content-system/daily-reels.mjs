import fs from "node:fs/promises";
import path from "node:path";
import { generateGroundedJson } from "./lib/gemini.mjs";
import { getElevenLabsUsage, preflightCharacters, resolveVoiceProfile, synthesizeSpeech } from "./lib/elevenlabs.mjs";
import { deliverFiles } from "./lib/google-drive.mjs";
import {
  assert, dateInTimezone, durationSeconds, ensureDir, ffprobe, loadProductClaims,
  loadProductionConfig, nowIsoInTimezone, run, safeSlug, writeJson,
} from "./lib/common.mjs";

const ROOT = process.cwd();
const SCREENSHOT_KEYS = ["inventory", "warehouse", "procurement", "omnichannel", "finance", "customers", "hr"];
const SCREENSHOT_PATHS = {
  inventory: "assets/screenshots/Stok Kartları & Envanter Yönetimi.png",
  warehouse: "assets/screenshots/Depo Yönetim Sistemi (WMS).png",
  procurement: "assets/screenshots/Akıllı Satın Alma & Tedarik Yönetimi.png",
  omnichannel: "assets/screenshots/Omnichannel Sipariş, Lojistik & E-Dönüşüm.png",
  finance: "assets/screenshots/Finans.png",
  customers: "assets/screenshots/müşterilergenel.png",
  hr: "assets/screenshots/İnsan Kaynakları.png",
};

function validateCreative(creative, expectedFormat, groundedUrls) {
  assert(creative && creative.format === expectedFormat, "Gemini did not return the expected creative format: " + expectedFormat);
  assert(typeof creative.hook === "string" && creative.hook.length >= 8 && creative.hook.length <= 100, expectedFormat + " hook must be 8-100 characters.");
  assert(typeof creative.problem === "string" && creative.problem.length >= 12 && creative.problem.length <= 220, expectedFormat + " problem text is missing or too long.");
  assert(typeof creative.solution === "string" && creative.solution.length >= 12 && creative.solution.length <= 220, expectedFormat + " solution text is missing or too long.");
  assert(SCREENSHOT_KEYS.includes(creative.screenshotKey), "Creative picked a screenshot outside the approved whitelist.");
  assert(Array.isArray(creative.proofPoints) && creative.proofPoints.length >= 1 && creative.proofPoints.length <= 3, "Each creative needs 1-3 visible product proof points.");
  assert(Array.isArray(creative.voiceScenes) && creative.voiceScenes.length === 5, "Each creative must contain exactly five narration scenes.");
  creative.voiceScenes.forEach((text, index) => {
    assert(typeof text === "string" && text.trim().length >= 8 && text.length <= 520, "Narration scene " + (index + 1) + " is empty or too long.");
  });
  assert(typeof creative.topic === "string" && creative.topic.length >= 3, "Creative topic is missing.");
  assert(typeof creative.moduleLabel === "string" && creative.moduleLabel.length >= 2, "Module label is missing.");
  assert(typeof creative.cta === "string" && creative.cta.length >= 4 && creative.cta.length <= 90, "CTA is missing.");
  assert(Array.isArray(creative.sources) && creative.sources.length >= 2, "Creative must cite at least two research sources.");
  creative.sources.forEach((source) => {
    assert(/^https?:\/\//i.test(source.url || ""), "Invalid source URL in " + expectedFormat + " creative.");
    assert(groundedUrls.has(source.url), "Creative cited a URL not returned by Gemini grounding: " + source.url);
  });
  const combined = [creative.hook, creative.problem, creative.solution, ...(creative.proofPoints || []), ...(creative.voiceScenes || []), creative.cta, creative.caption, creative.primaryText, creative.headline].join(" ").toLowerCase();
  assert(!/trendyol|hepsiburada|shopify|ar[aâ]s kargo|yurti[cç]i kargo|mng kargo/.test(combined), "Unverified third-party integrations are not allowed in the Reels script.");
  assert(!/garanti eder|%100 verim|sıfır hata|kesinlikle kâr|ciro(nuzu)? ikiye katla/i.test(combined), "Creative contains an absolute or unsupported marketing promise.");
}

function buildPrompt(config, claims, date) {
  return [
    "You are the in-house senior B2B SaaS content strategist, direct-response ad creative director and short-form video scriptwriter for Sunum ERP.",
    "Today: " + date + " (Europe/Istanbul). Target country: Turkey. Language: natural Turkish (tr-TR), modern business-owner vocabulary, no translated English jargon unless needed.",
    "TARGET SECTOR: " + JSON.stringify(config.sectorFocus.selectedSector),
    "SUNUM ERP CURRENT PRODUCT EVIDENCE (the codebase is the only source of product capabilities):",
    JSON.stringify(claims.verifiedAreas, null, 2),
    "BLOCKED CLAIMS:",
    JSON.stringify(claims.blockedClaims, null, 2),
    "AVAILABLE SCREENSHOT KEYS:",
    JSON.stringify(SCREENSHOT_PATHS, null, 2),
    "Research current Turkish customer complaints and pain points for this chosen sub-sector. Use Google Search and cite at least two useful, credible URLs for each creative. Search for recent customer language, competitor positioning, software objections, operational mistakes and costs. Distinguish research facts from creative inferences. Don't invent sample statistics.",
    "Create TWO genuinely different videos, each 20-45 seconds: (A) organic content to attract business owners and decision-makers as qualified followers and earn trust; CTA should invite following, saving or commenting, not immediate purchase. (B) Meta ad creative for cold/warm audiences; start from one painful problem, show product proof, then ask for a demo/website visit. Don't create one script and change only the CTA.",
    "Use a high-retention structure: visual/verbal hook in the first 1-2 seconds; tension or a surprising but honest insight; concrete product proof using the selected screenshot; one clear payoff; one CTA. No slow intro, no generic feature list, no fake urgency, no fake testimonials, no fabricated results, no fake UI.",
    "Narration must be split into exactly five scene texts in this order: hook, problem, solution with screenshot, 1-3 proof points, CTA. Each scene text must be speakable and concise. Add Eleven v4 audio tags sparingly where natural, such as [serious], [energetic], [confident]; never use SSML. Narration should fit a 20-45 second video.",
    "proofPoints must be visible/defensible from the chosen current screenshot and code evidence. Do not use seed/demo numbers as real performance claims; if a screenshot shows demo figures, say 'örnek ekran verisi' in proofDisclaimer or omit the number. Do not claim third-party connectors are active unless a real provider integration is explicitly verified in the evidence.",
    "Return JSON only, with fields: {dailyResearch:{topicOpportunity:string,customerLanguage:string,competitorObservation:string,sourceSummary:string}, creatives:[{format:'organic'|'paid', topic:string, persona:string, hook:string, problem:string, solution:string, screenshotKey:string, moduleLabel:string, proofPoints:string[], proofDisclaimer:string, cta:string, voiceScenes:string[5], caption:string, hashtags:string[], coverText:string, primaryText:string, headline:string, creativeRationale:string, sources:[{title:string,url:string,publishedAt:string|null,claim:string}]}]}.",
    "The creatives array must contain exactly one organic and one paid item. For a paid creative, primaryText and headline must be suitable for Meta Ads. For organic, primaryText/headline can be empty strings. Cite current sources, prefer official trade bodies and high quality reports, and keep publish date separate from data period.",
  ].join("\n\n");
}

function makeSrt(voiceScenes, durations) {
  let cursor = 0;
  const entries = [];
  for (let i = 0; i < voiceScenes.length; i++) {
    const duration = durations[i] / 30;
    const start = cursor;
    const end = cursor + Math.max(1, duration - 0.45);
    const stamp = (seconds) => {
      const ms = Math.round(seconds * 1000);
      const h = String(Math.floor(ms / 3600000)).padStart(2, "0");
      const m = String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0");
      const s = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
      const milli = String(ms % 1000).padStart(3, "0");
      return h + ":" + m + ":" + s + "," + milli;
    };
    entries.push((i + 1) + "\n" + stamp(start) + " --> " + stamp(end) + "\n" + voiceScenes[i].replace(/\[[^\]]+\]/g, "").trim());
    cursor = end - 12 / 30;
  }
  return entries.join("\n\n") + "\n";
}

async function assertAssets() {
  for (const relative of Object.values(SCREENSHOT_PATHS)) {
    await fs.access(path.join(ROOT, "public", relative));
  }
}

async function createOneCreative(creative, date, voiceProfile, workDir) {
  const id = safeSlug(date + "-" + creative.format + "-" + creative.topic);
  const audioDir = path.join(workDir, id, "audio");
  const outputDir = path.join(workDir, id, "output");
  await ensureDir(audioDir);
  await ensureDir(outputDir);

  const voiceFiles = [];
  const durations = [];
  const audioRecords = [];
  for (let i = 0; i < creative.voiceScenes.length; i++) {
    const name = "scene-" + String(i + 1).padStart(2, "0") + ".mp3";
    const outputFile = path.join(audioDir, name);
    const record = await synthesizeSpeech(creative.voiceScenes[i], outputFile, voiceProfile);
    const seconds = await durationSeconds(outputFile);
    const frames = Math.max(60, Math.ceil((seconds + 0.45) * 30));
    voiceFiles.push("audio/reels/" + id + "/" + name);
    durations.push(frames);
    audioRecords.push({ ...record, durationSeconds: seconds, frames });
  }

  const totalFrames = durations.reduce((sum, frames) => sum + frames, 0) - 4 * 12;
  const totalSeconds = totalFrames / 30;
  assert(totalSeconds >= 20 && totalSeconds <= 45, "Narrated video duration is " + totalSeconds.toFixed(1) + " sec; expected 20-45 sec. Shorten or rework the script.");

  const project = {
    id,
    format: creative.format,
    title: creative.topic,
    hook: creative.hook,
    problem: creative.problem,
    solution: creative.solution,
    screenshotKey: creative.screenshotKey,
    moduleLabel: creative.moduleLabel,
    proofPoints: creative.proofPoints,
    proofDisclaimer: creative.proofDisclaimer || "Görüntüler demo ortamından alınmıştır; veriler örnektir.",
    cta: creative.cta,
    website: "Sunum ERP",
    voiceoverFiles: voiceFiles,
    voiceScenes: creative.voiceScenes,
    sceneDurations: durations,
    musicFile: "assets/audio/v4/music/bg_tech_full.mp3",
    musicVolume: 0.07,
    accentColor: "#22C55E",
  };

  const propsPath = path.join(outputDir, "remotion-props.json");
  await writeJson(propsPath, { project });
  const publicAudioDir = path.join(ROOT, "public/audio/reels", id);
  await ensureDir(publicAudioDir);
  for (let i = 0; i < voiceFiles.length; i++) {
    const fileName = path.basename(voiceFiles[i]);
    await fs.copyFile(path.join(audioDir, fileName), path.join(publicAudioDir, fileName));
  }

  const videoPath = path.join(outputDir, id + ".mp4");
  await run("npx", [
    "remotion", "render", "src/index.ts", "SunumReel9x16", videoPath,
    "--props=" + propsPath,
    "--codec=h264", "--crf=18", "--pixel-format=yuv420p",
    "--concurrency=1", "--disallow-parallel-encoding",
  ]);

  const media = await ffprobe(videoPath);
  const videoStream = (media.streams || []).find((stream) => stream.codec_type === "video");
  const audioStream = (media.streams || []).find((stream) => stream.codec_type === "audio");
  assert(videoStream && videoStream.width === 1080 && videoStream.height === 1920, "Rendered Reels has the wrong video dimensions.");
  assert(videoStream.r_frame_rate === "30/1", "Rendered Reels is not 30 FPS.");
  assert(audioStream, "Rendered Reels contains no audio track.");
  assert(Number(media.format && media.format.duration) >= 20 && Number(media.format && media.format.duration) <= 46, "Rendered Reels duration failed the 20-45 second check.");

  const coverPath = path.join(outputDir, "cover.jpg");
  await run("ffmpeg", ["-hide_banner", "-y", "-ss", "1.5", "-i", videoPath, "-frames:v", "1", "-q:v", "2", coverPath]);

  const scriptPath = path.join(outputDir, "script.txt");
  await fs.writeFile(scriptPath, creative.voiceScenes.join("\n\n"), "utf8");
  const captionPath = path.join(outputDir, "caption.txt");
  await fs.writeFile(captionPath, (creative.caption || "") + "\n\n" + (creative.hashtags || []).join(" "), "utf8");
  const srtPath = path.join(outputDir, "subtitles.srt");
  await fs.writeFile(srtPath, makeSrt(creative.voiceScenes, durations), "utf8");
  const adCopyPath = path.join(outputDir, "meta-ad-copy.txt");
  await fs.writeFile(adCopyPath, "Primary text:\n" + (creative.primaryText || "") + "\n\nHeadline:\n" + (creative.headline || ""), "utf8");

  const manifest = {
    id,
    date,
    format: creative.format,
    topic: creative.topic,
    persona: creative.persona,
    creativeRationale: creative.creativeRationale,
    hook: creative.hook,
    screenshotKey: creative.screenshotKey,
    screenshotPath: SCREENSHOT_PATHS[creative.screenshotKey],
    moduleLabel: creative.moduleLabel,
    sources: creative.sources,
    voice: { name: voiceProfile.voiceName, voiceId: voiceProfile.voiceId, model: voiceProfile.modelId, settings: voiceProfile.voiceSettings },
    narrationCharacters: creative.voiceScenes.reduce((sum, item) => sum + item.length, 0),
    audioRecords,
    durationSeconds: Number(media.format.duration),
    outputBytes: Number(media.format.size),
    resolution: videoStream.width + "x" + videoStream.height,
    fps: videoStream.r_frame_rate,
    qualityChecks: { video: true, audio: true, subtitles: true, screenshotWhitelist: true, sourceCitations: true },
    generatedAt: nowIsoInTimezone("Europe/Istanbul"),
  };
  const manifestPath = path.join(outputDir, "manifest.json");
  await writeJson(manifestPath, manifest);

  const drive = await deliverFiles(date, creative.format, [
    { path: videoPath, mimeType: "video/mp4" },
    { path: coverPath, mimeType: "image/jpeg" },
    { path: scriptPath, mimeType: "text/plain" },
    { path: captionPath, mimeType: "text/plain" },
    { path: srtPath, mimeType: "application/x-subrip" },
    { path: adCopyPath, mimeType: "text/plain" },
    { path: manifestPath, mimeType: "application/json" },
  ]);

  return { id, format: creative.format, topic: creative.topic, durationSeconds: manifest.durationSeconds, drive };
}

async function main() {
  const config = await loadProductionConfig();
  const claims = await loadProductClaims();
  const date = process.env.CONTENT_DATE || dateInTimezone(config.timezone || "Europe/Istanbul");
  assert(config.market === "Türkiye" && config.language === "tr-TR", "This production profile is intended for the Turkey / Turkish launch.");
  assert(config.sectorFocus && config.sectorFocus.status === "APPROVED" && config.sectorFocus.selectedSector, "Daily Reels production is paused until the first target sector has been researched and approved. Run sector-research.mjs first.");
  await assertAssets();

  const planning = await generateGroundedJson(buildPrompt(config, claims, date), {
    temperature: 0.45,
    maxOutputTokens: 10000,
  });
  const plan = parseJsonFromModel(planning.text);
  assert(planning.sources.length >= 2, "Gemini did not return enough grounded web sources. No script or voiceover was generated.");
  assert(Array.isArray(plan.creatives) && plan.creatives.length === 2, "Gemini must return two separate Reels creatives.");
  const organic = plan.creatives.find((item) => item.format === "organic");
  const paid = plan.creatives.find((item) => item.format === "paid");
  assert(organic && paid, "Missing organic or paid creative.");
  const groundedUrls = new Set(planning.sources.map((source) => source.url));
  validateCreative(organic, "organic", groundedUrls);
  validateCreative(paid, "paid", groundedUrls);

  const allTexts = [...organic.voiceScenes, ...paid.voiceScenes];
  const spokenCharacters = allTexts.reduce((sum, text) => sum + String(text).replace(/\[[^\]]+\]/g, "").length, 0);
  const estimatedSeconds = spokenCharacters / 15.5;
  assert(estimatedSeconds >= 22 && estimatedSeconds <= 43, "Combined narration estimate is " + estimatedSeconds.toFixed(1) + " sec; rewrite before spending ElevenLabs credits.");
  const usageBefore = await preflightCharacters(allTexts);
  const voiceProfile = await resolveVoiceProfile();
  const finalUsage = await getElevenLabsUsage();
  assert(finalUsage.remainingCharacters >= usageBefore.requiredCharacters, "ElevenLabs available characters changed after preflight; stopping safely.");

  const researchDir = path.join(ROOT, "content-system/research");
  await ensureDir(researchDir);
  const researchRecord = {
    date,
    model: planning.model,
    groundedSources: planning.sources,
    searchQueries: planning.searchQueries,
    sourceUsage: planning.usage,
    topicOpportunity: plan.dailyResearch,
    creatives: plan.creatives.map((creative) => ({
      format: creative.format,
      topic: creative.topic,
      rationale: creative.creativeRationale,
      sources: creative.sources,
    })),
    elevenLabsPreflight: usageBefore,
    generatedAt: nowIsoInTimezone(config.timezone || "Europe/Istanbul"),
  };
  await writeJson(path.join(researchDir, date + "-daily-plan.json"), researchRecord);

  const workDir = path.join(ROOT, "out/content-system", date);
  await ensureDir(workDir);
  const delivered = [];
  delivered.push(await createOneCreative(organic, date, voiceProfile, workDir));
  delivered.push(await createOneCreative(paid, date, voiceProfile, workDir));

  const dayManifest = {
    date,
    targetSector: config.sectorFocus.selectedSector,
    generatedAt: nowIsoInTimezone(config.timezone || "Europe/Istanbul"),
    research: plan.dailyResearch,
    planningSources: planning.sources,
    elevenLabs: {
      voiceName: voiceProfile.voiceName,
      model: voiceProfile.modelId,
      settings: voiceProfile.voiceSettings,
      preflightCharacters: usageBefore.requiredCharacters,
      before: usageBefore,
      after: await getElevenLabsUsage(),
    },
    delivered,
    socialPublishing: "MANUAL_ONLY",
  };
  await writeJson(path.join(workDir, "day-manifest.json"), dayManifest);
  await writeJson(path.join(researchDir, date + "-delivery-manifest.json"), dayManifest);
  console.log("Daily Reels prepared and delivered to Drive:");
  for (const item of delivered) {
    console.log("- " + item.format + ": " + item.topic + " (" + item.durationSeconds.toFixed(1) + " sec)");
  }
}

main().catch((error) => {
  console.error("Daily Reels pipeline stopped:", error.message);
  process.exitCode = 1;
});
