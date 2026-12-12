import fs from "node:fs";
import path from "node:path";
import { chromium } from "playwright";

const BASE_URL = "https://cicekanaerpdemo.cicekanatechmedia.com";
const OUTPUT_DIR = path.resolve(process.cwd(), "public", "screens");

const DEFAULT_TARGETS = [
  { name: "01-home", url: `${BASE_URL}/` },
  { name: "02-dashboard", url: `${BASE_URL}/dashboard` },
  { name: "03-tours", url: `${BASE_URL}/tours` },
  { name: "04-fleet", url: `${BASE_URL}/fleet` },
  { name: "05-crm", url: `${BASE_URL}/crm` },
  { name: "06-finance", url: `${BASE_URL}/finance` },
];

function slugifyUrl(urlStr, index) {
  try {
    const parsed = new URL(urlStr);
    const clean = parsed.pathname.replace(/^\/+|\/+$/g, "").replace(/[^a-zA-Z0-9-_]+/g, "-");
    return `${String(index + 1).padStart(2, "0")}-${clean || "home"}`;
  } catch {
    return `${String(index + 1).padStart(2, "0")}-screen`;
  }
}

function parseTargets() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    return DEFAULT_TARGETS;
  }

  if (args[0].endsWith(".json") && fs.existsSync(args[0])) {
    const raw = JSON.parse(fs.readFileSync(args[0], "utf8"));
    return raw.map((item, idx) =>
      typeof item === "string"
        ? { name: slugifyUrl(item, idx), url: item }
        : { name: item.name || slugifyUrl(item.url, idx), url: item.url }
    );
  }

  return args.map((url, idx) => ({
    name: slugifyUrl(url, idx),
    url: url.startsWith("http") ? url : `${BASE_URL}${url.startsWith("/") ? "" : "/"}${url}`,
  }));
}

async function main() {
  const targets = parseTargets();
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  console.log(`🚀 Playwright başlatılıyor (${targets.length} ekran)...`);
  const browser = await chromium.launch({ headless: true });

  try {
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 },
      deviceScaleFactor: 2,
      ignoreHTTPSErrors: true,
    });

    const page = await context.newPage();

    for (const target of targets) {
      console.log(`📸 Yakalanıyor: ${target.url} -> ${target.name}.png`);
      try {
        await page.goto(target.url, { waitUntil: "networkidle", timeout: 30000 });
      } catch {
        await page.goto(target.url, { waitUntil: "domcontentloaded", timeout: 30000 });
      }

      // Kaydırma çubuklarını gizle ve animasyonların oturması için kısa bekleme yap
      await page.addStyleTag({
        content: `
          html, body, * {
            scrollbar-width: none !important;
            -ms-overflow-style: none !important;
          }
          *::-webkit-scrollbar {
            display: none !important;
            width: 0 !important;
            height: 0 !important;
          }
        `,
      });

      await page.evaluate(() => document.fonts?.ready);
      await page.waitForTimeout(800);

      const outPath = path.join(OUTPUT_DIR, `${target.name}.png`);
      await page.screenshot({
        path: outPath,
        type: "png",
        fullPage: false,
      });

      console.log(`✅ Kaydedildi: ${outPath}`);
    }
  } finally {
    await browser.close();
  }

  console.log("🎉 Tüm ekran görüntüleri tamamlandı.");
}

main().catch((err) => {
  console.error("❌ Ekran yakalama hatası:", err);
  process.exit(1);
});
