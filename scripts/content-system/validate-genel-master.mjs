#!/usr/bin/env node
/**
 * Pre-render integrity check for the prepared Sunum ERP "Genel" master video.
 * This script intentionally needs no API keys and performs no network calls.
 */
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const partFiles = [
  "src/projects/genel/genel-01-giris-ve-ozet.json",
  "src/projects/genel/genel-02-takvim.json",
  "src/projects/genel/genel-03-yapilacaklar.json",
  "src/projects/genel/genel-04-notlar.json",
  "src/projects/genel/genel-05-beyaz-tahta.json",
  "src/projects/genel/genel-06-senaryo-ve-kapanis.json",
];
const fail = (message) => {
  console.error(`GENEL PREFLIGHT FAILED: ${message}`);
  process.exitCode = 1;
};
const existsNonEmpty = (relativePath) => {
  const absolutePath = path.resolve(root, "public", relativePath);
  if (!absolutePath.startsWith(path.resolve(root, "public") + path.sep)) {
    fail(`Unsafe asset path: ${relativePath}`);
    return false;
  }
  try {
    return fs.statSync(absolutePath).isFile() && fs.statSync(absolutePath).size > 0;
  } catch {
    fail(`Missing or empty asset: public/${relativePath}`);
    return false;
  }
};
const collectAssetPaths = (value, output = []) => {
  if (typeof value === "string" && /\.(png|mp3|jpg|jpeg|webp)$/i.test(value)) {
    output.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((item) => collectAssetPaths(item, output));
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((item) => collectAssetPaths(item, output));
  }
  return output;
};

let sceneCount = 0;
let voiceoverCount = 0;
let durationFramesSum = 0;
const usedScreenshots = new Set();
const referencedAssets = new Set();
const missing = [];

for (const file of partFiles) {
  if (!fs.existsSync(path.resolve(root, file))) {
    fail(`Missing project part: ${file}`);
    continue;
  }
  let project;
  try {
    project = JSON.parse(fs.readFileSync(path.resolve(root, file), "utf8"));
  } catch (error) {
    fail(`Invalid JSON in ${file}: ${error.message}`);
    continue;
  }
  if (project.meta?.fps !== 30) fail(`${file}: expected 30 FPS`);
  if (project.meta?.transitionDurationFrames !== 15) {
    fail(`${file}: expected 15-frame transitions`);
  }

  for (const scene of project.scenes ?? []) {
    sceneCount += 1;
    durationFramesSum += Number(scene.durationFrames ?? 0);
    if (scene.voiceoverFile) voiceoverCount += 1;
    for (const asset of collectAssetPaths(scene)) {
      referencedAssets.add(asset);
      if (asset.startsWith("screens/genel/")) usedScreenshots.add(asset);
    }
    if (scene.sfx && scene.sfx !== "none") {
      const sfxPath = `assets/audio/sfx/${scene.sfx}.mp3`;
      referencedAssets.add(sfxPath);
    }
  }
  for (const key of ["musicFile", "logoFile"]) {
    if (project.meta?.[key]) referencedAssets.add(project.meta[key]);
  }
}

for (const asset of referencedAssets) {
  if (!existsNonEmpty(asset)) missing.push(asset);
}

const screenshotManifestPath = path.resolve(root, "public/screens/genel/screenshots-manifest.json");
if (!fs.existsSync(screenshotManifestPath)) {
  fail("Missing screenshots-manifest.json");
} else {
  const manifest = JSON.parse(fs.readFileSync(screenshotManifestPath, "utf8"));
  const actualPngs = fs.readdirSync(path.resolve(root, "public/screens/genel"))
    .filter((name) => name.toLowerCase().endsWith(".png"));
  const manifestPaths = new Set((manifest.screenshots ?? []).map((item) => item.filePath));
  const missingFromManifest = [...manifestPaths].filter((item) =>
    !fs.existsSync(path.resolve(root, "public", item))
  );
  const unusedCaptures = [...manifestPaths].filter((item) => !usedScreenshots.has(item));
  const usedNotInManifest = [...usedScreenshots].filter((item) => !manifestPaths.has(item));
  if (manifest.totalScreenshots !== 60 || manifest.screenshots?.length !== 60) {
    fail(`Expected 60 manifest screenshots; found ${manifest.screenshots?.length ?? 0}`);
  }
  if (actualPngs.length !== 60) fail(`Expected 60 PNG captures; found ${actualPngs.length}`);
  if (missingFromManifest.length) fail(`Manifest files missing: ${missingFromManifest.join(", ")}`);
  if (unusedCaptures.length) fail(`Prepared screenshots not used by scenes: ${unusedCaptures.join(", ")}`);
  if (usedNotInManifest.length) fail(`Scene screenshots absent from manifest: ${usedNotInManifest.join(", ")}`);
}

const actualAudio = fs.readdirSync(path.resolve(root, "public/audio/genel"))
  .filter((name) => name.toLowerCase().endsWith(".mp3"));
const uniqueVoiceovers = new Set();
for (const file of partFiles) {
  if (!fs.existsSync(path.resolve(root, file))) continue;
  const project = JSON.parse(fs.readFileSync(path.resolve(root, file), "utf8"));
  for (const scene of project.scenes ?? []) {
    if (scene.voiceoverFile) uniqueVoiceovers.add(scene.voiceoverFile);
  }
}
if (actualAudio.length !== 45) fail(`Expected 45 prepared General MP3 files; found ${actualAudio.length}`);
if (voiceoverCount !== 45 || uniqueVoiceovers.size !== 45) {
  fail(`Expected 45 unique scene voiceovers; found ${voiceoverCount} scene references / ${uniqueVoiceovers.size} unique files`);
}

const transitionOverlap = Math.max(0, sceneCount - 1) * 15;
const finalFrames = durationFramesSum - transitionOverlap;
if (sceneCount !== 45) fail(`Expected 45 scenes; found ${sceneCount}`);
if (finalFrames !== 50979) fail(`Expected 50,979 master frames; calculated ${finalFrames}`);
if (!fs.readFileSync(path.resolve(root, "src/Root.tsx"), "utf8").includes("SunumERPGenelYouTube")) {
  fail("SunumERPGenelYouTube composition is not registered in src/Root.tsx");
}

if (process.exitCode) process.exit(process.exitCode);
console.log(JSON.stringify({
  status: "ready",
  module: "Genel",
  projectParts: partFiles.length,
  scenes: sceneCount,
  screenshots: usedScreenshots.size,
  screenshotManifestEntries: 60,
  voiceoverTracks: uniqueVoiceovers.size,
  audioFiles: actualAudio.length,
  fps: 30,
  resolution: "1920x1080",
  frames: finalFrames,
  durationSeconds: finalFrames / 30,
  missingAssets: missing.length,
}, null, 2));
