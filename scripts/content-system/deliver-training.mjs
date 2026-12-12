import path from "node:path";
import { deliverFiles, uploadTrainingVideo } from "./lib/google-drive.mjs";
import { dateInTimezone, durationSeconds, ffprobe, writeJson, nowIsoInTimezone } from "./lib/common.mjs";

async function main() {
  const filePath = path.resolve(process.argv[2] || "out/SunumERPGenel-Full.mp4");
  const date = process.env.CONTENT_DATE || dateInTimezone("Europe/Istanbul");
  const result = await uploadTrainingVideo(date, filePath);
  const media = await ffprobe(filePath);
  const manifest = {
    product: "Sunum ERP",
    contentType: "long-training-video",
    date,
    title: "Sunum ERP Genel Modülü — Tam Eğitim Rehberi",
    durationSeconds: Number(media.format && media.format.duration),
    bytes: Number(media.format && media.format.size),
    resolution: "1920x1080",
    frameRate: "30 FPS",
    driveFile: result.uploaded,
    driveFolderId: result.folder.id,
    deliveredAt: nowIsoInTimezone("Europe/Istanbul"),
    publishing: "MANUAL_ONLY",
  };
  const manifestPath = path.resolve("out/SunumERPGenel-training-manifest.json");
  await writeJson(manifestPath, manifest);
  const uploadedManifest = await deliverFiles(date, "Uzun-Egitim-Metadata", [
    { path: manifestPath, mimeType: "application/json" },
  ]);
  console.log("Training video uploaded to Google Drive.");
  console.log("Folder:", result.folder.name, "date:", date);
  console.log("Video:", result.uploaded.name, "duration:", manifest.durationSeconds, "seconds");
  console.log("Drive file ID:", result.uploaded.id);
  console.log("Manifest uploaded:", uploadedManifest.uploaded[0].id);
}

main().catch((error) => {
  console.error("Training video Drive delivery failed:", error.message);
  process.exitCode = 1;
});
