import path from "node:path";
import { readJson, writeJson } from "./lib/common.mjs";

async function main() {
  const moduleId = process.argv[2] || process.env.TRAINING_MODULE_ID;
  if (!moduleId) throw new Error("Provide TRAINING_MODULE_ID.");
  const manifest = await readJson("out/training/module-manifest.json");
  if (manifest.moduleId !== moduleId) {
    throw new Error("The generated manifest belongs to " + manifest.moduleId + ", not " + moduleId + ".");
  }
  const seriesPath = path.resolve("content-system/training-series.json");
  const series = await readJson(seriesPath);
  const episode = series.episodes.find((item) => item.moduleId === moduleId);
  if (!episode) throw new Error("Training episode was not found in training-series.json: " + moduleId);
  episode.status = manifest.coverageComplete ? "COMPLETED" : "PARTIAL_REVIEW";
  episode.completedAt = new Date().toISOString();
  episode.coverageComplete = Boolean(manifest.coverageComplete);
  episode.inaccessibleRoutes = manifest.inaccessibleRoutes || [];
  episode.sourceRoutesMissing = manifest.sourceRoutesMissing || [];
  episode.workflowRunUrl = process.env.GITHUB_SERVER_URL && process.env.GITHUB_REPOSITORY && process.env.GITHUB_RUN_ID
    ? process.env.GITHUB_SERVER_URL + "/" + process.env.GITHUB_REPOSITORY + "/actions/runs/" + process.env.GITHUB_RUN_ID
    : null;
  episode.production = {
    routeCount: manifest.routeCount,
    screenshotCount: manifest.screenshotCount,
    sceneCount: manifest.sceneCount,
    narrationCharacters: manifest.narrationCharacters,
    videoTitle: manifest.title,
  };
  await writeJson(seriesPath, series);
  console.log(
    manifest.coverageComplete
      ? "Marked episode as COMPLETED:"
      : "Marked episode as PARTIAL_REVIEW (some source/UI routes could not be captured):",
    moduleId
  );
}

main().catch((error) => {
  console.error("Could not update training series status:", error.stack || error.message);
  process.exitCode = 1;
});
