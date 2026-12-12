import path from "node:path";
import {
  ensureFolder,
  getDeliveryRoot,
  uploadResumable,
} from "./lib/google-drive.mjs";
import { readJson, safeSlug } from "./lib/common.mjs";

async function main() {
  const manifest = await readJson("out/training/module-manifest.json");
  const moduleId = manifest.moduleId;
  const targetDate = manifest.targetSunday;
  const title = manifest.title || moduleId;
  const videoPath = process.argv[2] || path.join("out/training", safeSlug(moduleId) + ".mp4");

  const root = await getDeliveryRoot();
  const trainingRoot = await ensureFolder("01-Uzun-Egitim", root.id);
  const dateFolder = await ensureFolder(targetDate, trainingRoot.id);
  const moduleFolder = await ensureFolder(String(manifest.order || "") + safeSlug(title), dateFolder.id);

  const files = [
    { path: videoPath, mimeType: "video/mp4" },
    { path: "out/training/training-script.md", mimeType: "text/markdown" },
    { path: "out/training/subtitles.srt", mimeType: "application/x-subrip" },
    { path: "out/training/module-manifest.json", mimeType: "application/json" },
    { path: "out/training/source-report.md", mimeType: "text/markdown" },
    { path: "out/training/capture-report.md", mimeType: "text/markdown" },
    { path: "out/training/discovery.json", mimeType: "application/json" },
    { path: "out/training/captures.json", mimeType: "application/json" },
    { path: "out/training/narration.json", mimeType: "application/json" },
  ];

  const uploaded = [];
  for (const file of files) {
    const item = await uploadResumable(file.path, moduleFolder.id, file.mimeType);
    uploaded.push({
      name: item.name,
      id: item.id,
      sizeBytes: item.sizeBytes,
      webViewLink: item.webViewLink,
    });
    console.log("Uploaded:", item.name);
  }

  console.log(JSON.stringify({
    folder: moduleFolder.name,
    folderId: moduleFolder.id,
    title,
    targetDate,
    uploaded,
  }, null, 2));
}

main().catch((error) => {
  console.error("Module training Drive delivery failed:", error.stack || error.message);
  process.exitCode = 1;
});
