import path from "node:path";
import { loadProductionConfig, readJson, writeJson, nowIsoInTimezone } from "./lib/common.mjs";

async function main() {
  const sectorId = process.argv[2];
  if (!sectorId) throw new Error("Usage: node scripts/content-system/approve-sector.mjs <sector-id>");
  const reportPath = path.resolve("content-system/research/sector-selection-research.json");
  const report = await readJson(reportPath);
  const selected = (report.sectors || []).find((sector) => sector.id === sectorId);
  if (!selected) throw new Error("Sector ID was not found in the latest research report: " + sectorId);
  if (!report.primaryTarget || report.primaryTarget.sectorId !== sectorId) {
    throw new Error("The selected sector is not the report's top recommended primary target. Review the report and use the recommended primary sector, or create a documented manual override first.");
  }

  const config = await loadProductionConfig();
  config.sectorFocus = {
    status: "APPROVED",
    selectedSector: {
      id: selected.id,
      name: selected.name,
      targetSubsegment: selected.targetSubsegment,
      buyer: selected.buyer,
      productFit: selected.productFit,
      productGaps: selected.productGaps,
      why: report.primaryTarget.why,
      approvedAt: nowIsoInTimezone("Europe/Istanbul"),
      researchFile: "content-system/research/sector-selection-research.json",
    },
    candidateSectors: (report.sectors || []).map((sector) => sector.id),
  };
  await writeJson(path.resolve("content-system/config/production.json"), config);
  console.log("Target sector approved:", selected.name);
  console.log("Daily Reels production can now proceed when API and Drive secrets are configured.");
}

main().catch((error) => {
  console.error("Sector approval failed:", error.message);
  process.exitCode = 1;
});
