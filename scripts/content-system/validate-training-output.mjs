import fs from "node:fs/promises";
import path from "node:path";
import { durationSeconds, readJson } from "./lib/common.mjs";

async function ensureNonEmpty(filePath, label) {
  const stat = await fs.stat(filePath).catch(() => null);
  if (!stat?.isFile() || stat.size < 100) throw new Error(label + " is missing or unexpectedly small: " + filePath);
  return stat;
}

async function main() {
  const capture = await readJson("out/training/captures.json");
  const discovery = await readJson("out/training/discovery.json");
  const props = await readJson("out/training/remotion-props.json");
  const manifest = await readJson("out/training/module-manifest.json");
  const narration = await readJson("out/training/narration.json");
  const project = props.project;

  if (!project || !Array.isArray(project.scenes)) throw new Error("Remotion props do not contain a project.scenes array.");
  if (manifest.moduleId !== discovery.episode.moduleId || capture.episode.moduleId !== manifest.moduleId) {
    throw new Error("The discovery, capture and render manifest module IDs do not match.");
  }

  const successfulPages = capture.pages.filter((page) => page.success);
  const browserScenes = project.scenes.filter((scene) => scene.type === "BrowserShowcaseScene");
  const missingRoutes = successfulPages.filter((page) =>
    !browserScenes.some((scene) => {
      try { return new URL(scene.url).pathname === page.route; } catch { return false; }
    })
  );
  if (missingRoutes.length) {
    throw new Error("The Remotion course is missing route scenes: " + missingRoutes.map((page) => page.route).join(", "));
  }

  const screenshotRefs = new Set();
  let screenshotCount = 0;
  for (const page of successfulPages) {
    const scene = browserScenes.find((item) => {
      try { return new URL(item.url).pathname === page.route; } catch { return false; }
    });
    if (!scene) continue;
    const pageCaptures = page.captures || [];
    if (scene.steps.length !== pageCaptures.length) {
      throw new Error("Not every captured UI state is in the video scene for " + page.route +
        " (captured " + pageCaptures.length + ", in video " + scene.steps.length + ").");
    }
    for (const step of scene.steps) {
      const file = path.join("public", step.screenshot);
      await ensureNonEmpty(file, "Screenshot");
      screenshotRefs.add(step.screenshot);
      screenshotCount++;
    }
  }
  if (screenshotCount !== capture.captureCount || screenshotRefs.size !== capture.captureCount) {
    throw new Error("Screenshot coverage mismatch. Capture manifest: " + capture.captureCount +
      ", referenced in course: " + screenshotRefs.size + ".");
  }

  let voiceSeconds = 0;
  for (const scene of project.scenes) {
    if (!scene.voiceoverFile) throw new Error("A scene has no voiceover file: " + scene.id);
    const audioFile = path.join("public", scene.voiceoverFile);
    await ensureNonEmpty(audioFile, "Voiceover");
    const seconds = await durationSeconds(audioFile);
    const reservedSeconds = scene.durationFrames / project.meta.fps;
    if (reservedSeconds < seconds) {
      throw new Error("Scene duration is shorter than its voiceover: " + scene.id);
    }
    voiceSeconds += seconds;
  }

  await ensureNonEmpty("out/training/training-script.md", "Training script");
  await ensureNonEmpty("out/training/subtitles.srt", "Subtitles");
  await ensureNonEmpty("out/training/capture-report.md", "Capture report");
  if (!Array.isArray(narration.narration) || narration.narration.length !== project.scenes.length) {
    throw new Error("Narration metadata does not match the number of Remotion scenes.");
  }
  if (manifest.routeCount !== successfulPages.length || manifest.screenshotCount !== capture.captureCount) {
    throw new Error("Course manifest route/screenshot counters are inconsistent.");
  }
  if (Boolean(manifest.coverageComplete) !== Boolean(capture.coverageComplete)) {
    throw new Error("Course manifest does not accurately reflect the route capture coverage status.");
  }

  console.log(JSON.stringify({
    moduleId: manifest.moduleId,
    routes: successfulPages.length,
    capturedUiStates: screenshotCount,
    scenes: project.scenes.length,
    voiceoverSeconds: Math.round(voiceSeconds),
    warningCount: capture.warnings.length,
    result: "PASS",
  }, null, 2));
}

main().catch((error) => {
  console.error("Training output validation failed:", error.stack || error.message);
  process.exitCode = 1;
});
