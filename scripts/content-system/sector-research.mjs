import path from "node:path";
import { generateGroundedJson } from "./lib/gemini.mjs";
import { readJson, writeJson, ensureDir, safeSlug, nowIsoInTimezone } from "./lib/common.mjs";

const ROOT = process.cwd();
const candidates = [
  { id: "wholesale-distribution", name: "Toptan ticaret, distribütörler ve bölgesel toptancılar", codeFit: 9.2, fitEvidence: ["Stok kartları, lot/seri, maliyet katmanları, çoklu depo, WMS, satın alma, ROP, tedarikçi, depo transferi"] },
  { id: "warehouse-ecommerce", name: "Kendi deposu olan e-ticaret markaları ve çok kanallı satıcılar", codeFit: 7.8, fitEvidence: ["Stok, satın alma, WMS, omnichannel sipariş, iade/RMA, stok rezervasyonu; sağlayıcı API bağlantıları canlı olarak henüz doğrulanmadı"] },
  { id: "agencies-services", name: "Reklam ajansları ve proje bazlı hizmet işletmeleri", codeFit: 8.0, fitEvidence: ["CRM, lead, proje, görev, personel, içerik takvimi, sosyal medya, finans"] },
  { id: "hospitality-hotels", name: "Otel, pansiyon ve konaklama işletmeleri", codeFit: 2.5, fitEvidence: ["Güncel dashboard menüsünde ayrı bir otel/konaklama sayfası ve Prisma PMS modeli doğrulanmadı. Yalnızca konsept/demo varlıkları gerçek operasyon kabiliyeti sayılmamalı."] },
  { id: "tourism-rentacar", name: "Tur operatörleri ve rent-a-car işletmeleri", codeFit: 2.0, fitEvidence: ["Güncel dashboard menüsünde ayrı turizm/rent-a-car operasyon sayfası ve rezervasyon/fleet API akışı doğrulanmadı. Turizm tanıtım videosu veya konsept ekranı gerçek ürün modülü sayılmamalı."] },
];

const claims = await readJson(path.join(ROOT, "content-system/knowledge/product-claims.json"));
const prompt = [
  "Türkiye pazarı için Sunum ERP'nin ilk satış nişini seçmeye yönelik kapsamlı, güncel ve kaynaklı bir araştırma yap.",
  "Bugünün tarihi: " + nowIsoInTimezone("Europe/Istanbul") + " (Europe/Istanbul). Pazar verilerinde yayın tarihi ile verinin kapsadığı dönemi ayrı ayrı belirt.",
  "Sunum ERP'nin en güncel yazılım kaynağı rezervix/sunumerp deposudur. Eski Çiçekana ERP ürün bilgi belgesini kaynak alma.",
  "Önemli kod inceleme notu: güncel dashboard menüsünde stok, WMS, satın alma, omnichannel, CRM/lead, proje/görev, finance ve sosyal/içerik sayfaları var. app/dashboard/turizm/page.tsx ve app/dashboard/rentacar/page.tsx bulunamadı; Prisma model listesinde konaklama/rezervasyon ve fleet/rentacar modelleri de doğrulanmadı. Bu nedenle hospitality ve rent-a-car için sadece konsept ekranları varsa bunları production özellik gibi sayma; codeFit en fazla 2.5/10 olsun.",
  "Aday sektörler:",
  JSON.stringify(candidates, null, 2),
  "Ürünün doğrulanmış alanları:",
  JSON.stringify(claims.verifiedAreas, null, 2),
  "Engellenen/teyitsiz iddialar:",
  JSON.stringify(claims.blockedClaims, null, 2),
  "Önemli kod inceleme notu: güncel dashboard menüsünde stok, WMS, satın alma, omnichannel, CRM/lead, proje/görev, finance ve sosyal/içerik sayfaları var. Ayrı otel, turizm ve rent-a-car operasyon sayfaları veya ilişkili Prisma modelleri doğrulanmadı; bu adaylara yalnızca konsept görsellerinden puan verme.\nŞu konuları sektör başına araştır: Türkiye'deki işletme sayısı ve segment dağılımı; müşteri problemlerinin somut kanıtı; problem sıklığı ve maddi etkisi; mevcut yazılım alternatifleri ve rekabet; işletmenin yazılıma ödeme gücü veya ödeme davranışı için kanıtlar; satış döngüsünün tahmini ve satın alma karar vericisi; Türkiye'de ulaşılabilir müşteri kanalları ve Instagram/Meta içerik potansiyeli; Sunum ERP'nin hazır olan özellikleri ve satış öncesi kapatılması gereken ürün boşlukları.",
  "Tercihen Ticaret Bakanlığı, TÜİK, TOBB, KOSGEB, sektör birlikleri, resmî entegrasyon dokümanları, güvenilir araştırma şirketleri ve doğrudan müşteri yorumları kullan. Reddit/forum/şikayet içeriklerini yalnızca nitel bulgu olarak kullan; örneklem temsiliyetini abartma.",
  "Her somut pazar iddiası için URL, kaynak başlığı, yayın tarihi (bulunamazsa null) ve verinin ait olduğu dönem/ölçüm açıklaması ver. Aynı kaynağın yayın tarihini olay/veri tarihi yerine yazma. Kaynakları uydurma.",
  "Her sektör için 0-10 puanları üret: painUrgency, abilityToPay, competitiveWhitespace (10 = daha iyi boşluk/farklılaşma), timeToFirstSale (10 = daha kısa satış), reachableOnMeta. codeFit puanı verdiğim kod eşleşme seviyesinden türet ama 10 üzerinden 10 vermek zorunda değilsin. Her puanı kaynak veya açık çıkarımla gerekçelendir.",
  "Hızlı satış hedefi için ağırlıklı skor: codeFit 30%, painUrgency 20%, abilityToPay 15%, competitiveWhitespace 15%, timeToFirstSale 15%, reachableOnMeta 5%. Ağırlıkları aşikâr biçimde hesapla. Eksik kanıt varsa confidence düşür; sayısal veriyi tahmin diye işaretle.",
  "Sonuçta sadece 'en büyük pazar'ı değil, Sunum ERP'nin bugün güçlü olduğu ve ilk 1-3 müşteriyi gerçekçi biçimde kapatabileceği alt segmenti seç. Tek bir ilk hedef, bir yedek hedef, gerekçe, olmazsa olmaz ürün boşlukları, 30 günlük kanıtlama planı ve ilk 10 Reels müşteri problemi üret.",
  "Çıktıyı yalnızca geçerli JSON olarak ver. Şema: {executiveSummary:string, marketContext:string, sectors:[{id:string,name:string,codeFit:number,painUrgency:number,abilityToPay:number,competitiveWhitespace:number,timeToFirstSale:number,reachableOnMeta:number,weightedScore:number,confidence:'high'|'medium'|'low',targetSubsegment:string,buyer:string,painPoints:string[],productFit:string[],productGaps:string[],competitors:[{name:string,positioning:string,evidenceUrl:string}],salesMotion:string,metaAngles:string[],scoreRationale:string,sources:[{title:string,url:string,publishedAt:string|null,dataPeriod:string,claim:string}]}],primaryTarget:{sectorId:string,subsegment:string,why:string,firstOffer:string,firstBuyer:string},secondaryTarget:{sectorId:string,why:string},productRisks:string[],30DayValidationPlan:[{week:number,actions:string[],successCriteria:string[]}],firstReelsProblems:[{problem:string,hookIdea:string,format:'organic'|'paid',reason:string}],openQuestions:string[] }",
].join("\n\n");

const result = await generateGroundedJson(prompt, { temperature: 0.2, maxOutputTokens: 16000 });
let json;
try { json = JSON.parse(result.text); } catch {
  const { parseJsonFromModel } = await import("./lib/common.mjs");
  json = parseJsonFromModel(result.text);
}
json.researchMeta = {
  generatedAt: nowIsoInTimezone("Europe/Istanbul"),
  model: result.model,
  groundingSources: result.sources,
  searchQueries: result.searchQueries,
  tokenUsage: result.usage,
  candidateList: candidates,
};
const weightMap = {
  codeFit: 0.30,
  painUrgency: 0.20,
  abilityToPay: 0.15,
  competitiveWhitespace: 0.15,
  timeToFirstSale: 0.15,
  reachableOnMeta: 0.05,
};
const candidateMap = new Map(candidates.map((candidate) => [candidate.id, candidate]));
if (!Array.isArray(json.sectors) || json.sectors.length !== candidates.length) {
  throw new Error("Sector research must include all five candidate sectors. The report was not accepted.");
}
if (result.sources.length < 5) {
  throw new Error("Gemini grounding returned fewer than five source links. The sector report was not accepted.");
}
const groundedUrls = new Set(result.sources.map((source) => source.url));
for (const sector of json.sectors) {
  if (!Array.isArray(sector.sources) || sector.sources.length < 2) {
    throw new Error("The sector report must include at least two sources for " + sector.id);
  }
  for (const source of sector.sources) {
    if (!groundedUrls.has(source.url)) {
      throw new Error("The sector report cited an ungrounded or hallucinated URL: " + source.url);
    }
  }
}
for (const sector of json.sectors) {
  const candidate = candidateMap.get(sector.id);
  if (!candidate) throw new Error("Gemini returned an unknown sector ID: " + sector.id);
  sector.codeFit = candidate.codeFit;
  const scores = ["painUrgency", "abilityToPay", "competitiveWhitespace", "timeToFirstSale", "reachableOnMeta"];
  for (const key of scores) {
    const value = Number(sector[key]);
    if (!Number.isFinite(value) || value < 0 || value > 10) throw new Error("Invalid " + key + " score for " + sector.id);
    sector[key] = value;
  }
  sector.weightedScore = Number((
    sector.codeFit * weightMap.codeFit +
    sector.painUrgency * weightMap.painUrgency +
    sector.abilityToPay * weightMap.abilityToPay +
    sector.competitiveWhitespace * weightMap.competitiveWhitespace +
    sector.timeToFirstSale * weightMap.timeToFirstSale +
    sector.reachableOnMeta * weightMap.reachableOnMeta
  ).toFixed(2));
}
json.sectors.sort((a, b) => b.weightedScore - a.weightedScore);
const topSector = json.sectors[0];
const secondSector = json.sectors[1];
if (topSector) {
  const modelPrimary = json.primaryTarget || {};
  json.primaryTarget = {
    sectorId: topSector.id,
    subsegment: topSector.targetSubsegment,
    why: "Ağırlıklı puanlama sonucunda " + topSector.weightedScore + "/10 ile ilk sırada. " + (topSector.scoreRationale || ""),
    firstOffer: modelPrimary.firstOffer || topSector.salesMotion || "Ürünün doğrulanmış stok, WMS ve satın alma modüllerine dayalı ihtiyaç analizi ve kısa uygulama demosu.",
    firstBuyer: topSector.buyer,
  };
}
if (secondSector) {
  json.secondaryTarget = {
    sectorId: secondSector.id,
    why: "Ağırlıklı puanlamada " + secondSector.weightedScore + "/10 ile ikinci sırada. " + (secondSector.scoreRationale || ""),
  };
}
json.scoringWeights = weightMap;
json.highestWeightedSector = json.sectors[0] ? {
  sectorId: json.sectors[0].id,
  weightedScore: json.sectors[0].weightedScore,
} : null;
const outputDir = path.join(ROOT, "content-system/research");
await ensureDir(outputDir);
const outputPath = path.join(outputDir, "sector-selection-research.json");
await writeJson(outputPath, json);
console.log("Sector research report saved:", outputPath);
console.log("Recommended primary target:", json.primaryTarget && json.primaryTarget.sectorId);
console.log("Gemini model:", result.model, "| grounded source links:", result.sources.length);
console.log("Review the scored evidence and product gaps before changing production.json selectedSector.");
