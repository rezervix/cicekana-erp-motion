import fs from "node:fs/promises";
import path from "node:path";
import { chromium } from "playwright";
import { ensureDir, readJson, safeSlug, writeJson } from "./lib/common.mjs";

const ROOT = process.cwd();
const DISCOVERY_FILE = path.join(ROOT, "out/training/discovery.json");
const CAPTURE_FILE = path.join(ROOT, "out/training/captures.json");
const TRAINING_DIR_FOR_REPORT = path.join(ROOT, "out/training");
const SCREEN_ROOT = path.join(ROOT, "public/screens/training");
const BASE_URL = (process.env.SUNUM_ERP_BASE_URL || "https://sunumerp.vercel.app").replace(/\/+$/, "");
const VIEWPORT = { width: 1920, height: 1080 };
const MAX_TABS_PER_ROUTE = Number(process.env.TRAINING_MAX_TABS_PER_ROUTE || 64);
const MAX_MODAL_OPENERS_PER_ROUTE = Number(process.env.TRAINING_MAX_MODAL_OPENERS_PER_ROUTE || 100);
const MAX_SCROLL_STATES_PER_ROUTE = Number(process.env.TRAINING_MAX_SCROLL_STATES_PER_ROUTE || 6);
const PAGE_TIMEOUT = Number(process.env.TRAINING_PAGE_TIMEOUT_MS || 35000);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const normalize = (s) => String(s || "").replace(/\s+/g, " ").trim();
const visibleText = async (locator, limit = 80) => {
  const count = Math.min(await locator.count().catch(() => 0), limit);
  const result = [];
  for (let i = 0; i < count; i++) {
    const item = locator.nth(i);
    if (!(await item.isVisible().catch(() => false))) continue;
    const text = normalize(await item.innerText().catch(() => ""));
    if (text && !result.includes(text)) result.push(text.slice(0, 180));
  }
  return result;
};
const unique = (values) => [...new Set(values.filter(Boolean))];

async function saveScreenshot(page, episodeId, routeKey, captureId, label, detail, captures, kind) {
  const folder = path.join(SCREEN_ROOT, episodeId);
  await ensureDir(folder);
  const filename = safeSlug(routeKey + "-" + captureId) + ".jpg";
  const absolute = path.join(folder, filename);
  await page.screenshot({
    path: absolute,
    type: "jpeg",
    quality: 88,
    animations: "disabled",
    caret: "hide",
  });
  const relative = "screens/training/" + episodeId + "/" + filename;
  captures.push({
    id: captureId,
    kind,
    label: normalize(label).slice(0, 120) || "Ekran görünümü",
    detail: normalize(detail).slice(0, 500),
    screenshot: relative,
    route: page.url().replace(BASE_URL, "") || "/dashboard",
  });
}

async function collectPageFacts(page) {
  const data = await page.evaluate(() => {
    const text = (el) => (el?.innerText || el?.textContent || "").replace(/\s+/g, " ").trim();
    const visible = (el) => {
      if (!(el instanceof HTMLElement)) return false;
      const style = window.getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      return style.display !== "none" && style.visibility !== "hidden" && Number(style.opacity || 1) > 0 && rect.width > 0 && rect.height > 0;
    };
    const pick = (selector, max = 60) => Array.from(document.querySelectorAll(selector))
      .filter(visible).map(text).filter(Boolean).slice(0, max);
    const links = Array.from(document.querySelectorAll('a[href]'))
      .filter(visible)
      .map((a) => {
        const href = a.getAttribute("href") || "";
        return { href, label: text(a).slice(0, 120) };
      })
      .filter((a) => a.href.startsWith("/dashboard"));
    const main = document.querySelector("main") || document.querySelector('[role="main"]') || document.body;
    const bodyText = text(main).slice(0, 9000);
    return {
      title: document.title || "",
      headings: pick("h1,h2,h3,[role=heading]", 50),
      tabs: pick('[role="tab"]', 40),
      buttons: pick("button,[role=button]", 100),
      tableHeaders: pick("th,[role=columnheader]", 60),
      formFields: Array.from(document.querySelectorAll("input,textarea,select,[role=combobox]"))
        .filter(visible).slice(0, 80).map((el) => {
          const label = el.labels?.[0] ? text(el.labels[0]) : "";
          const options = el instanceof HTMLSelectElement
            ? Array.from(el.options).map((option) => text(option)).filter(Boolean).slice(0, 20)
            : [];
          return {
            label: label.slice(0, 100),
            placeholder: (el.getAttribute("placeholder") || "").slice(0, 100),
            type: el.getAttribute("type") || el.tagName.toLowerCase(),
            required: Boolean(el.required || el.getAttribute("aria-required") === "true"),
            options,
          };
        }),
      links,
      bodyText,
      scrollHeight: Math.max(document.body.scrollHeight, document.documentElement.scrollHeight),
      viewportHeight: window.innerHeight,
    };
  });
  data.links = data.links.filter((item, index, all) => all.findIndex((other) => other.href === item.href) === index);
  return data;
}

function statusLabel(status, fallback) {
  if (status === 401 || status === 403) return "Yetki veya oturum kısıtı";
  if (status === 404) return "Canlı ortamda sayfa bulunamadı";
  if (status >= 500) return "Canlı ortam sunucu hatası";
  return fallback || "Sayfa açılamadı";
}

async function main() {
  const discovery = await readJson(DISCOVERY_FILE);
  const episodeId = discovery.episode.moduleId;
  const screenFolder = path.join(SCREEN_ROOT, episodeId);
  await fs.rm(screenFolder, { recursive: true, force: true });
  await ensureDir(screenFolder);

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: VIEWPORT,
    deviceScaleFactor: 1,
    locale: "tr-TR",
    timezoneId: "Europe/Istanbul",
    colorScheme: "light",
    reducedMotion: "reduce",
    ignoreHTTPSErrors: false,
  });

  const loginResponse = await context.request.post(BASE_URL + "/api/auth/demo", {
    timeout: 30000,
    headers: { "Accept": "application/json" },
  }).catch((error) => {
    throw new Error("Sunum ERP demo oturumu başlatılamadı. Canlı demo endpoint'ine erişilemiyor: " + error.message);
  });
  if (!loginResponse.ok()) {
    const body = await loginResponse.text().catch(() => "");
    throw new Error("Demo oturumu HTTP " + loginResponse.status() + ". Canlı ortam kaynak kodundaki demo girişi ile eşleşmiyor. " + body.slice(0, 500));
  }
  const loginData = await loginResponse.json().catch(() => ({}));
  if (!loginData.user) throw new Error("Demo giriş API'si başarılı yanıt verdi ancak kullanıcı bilgisi dönmedi.");

  const meResponse = await context.request.get(BASE_URL + "/api/auth/me", { timeout: 20000 });
  if (!meResponse.ok()) throw new Error("Demo cookie doğrulanamadı: /api/auth/me HTTP " + meResponse.status());
  const meData = await meResponse.json().catch(() => ({}));
  if (!meData.user || String(meData.user.id) !== String(loginData.user.id)) {
    throw new Error("Demo oturumu /api/auth/me üzerinden doğrulanamadı veya kullanıcı kimliği eşleşmiyor.");
  }

  // The authenticated session is deliberately read-only. Any API mutation after login is blocked.
  await context.route("**/api/**", async (route) => {
    const method = route.request().method().toUpperCase();
    if (["GET", "HEAD", "OPTIONS"].includes(method)) return route.continue();
    return route.abort("blockedbyclient");
  });
  await context.route("**/*", async (route) => {
    const method = route.request().method().toUpperCase();
    if (["GET", "HEAD", "OPTIONS"].includes(method)) return route.continue();
    return route.abort("blockedbyclient");
  });

  const page = await context.newPage();
  page.setDefaultTimeout(12000);
  const routeTargets = new Map();
  for (const item of discovery.pages || []) {
    routeTargets.set(item.route, item);
    for (const nested of item.nestedPages || []) {
      if (!nested.isDynamic) {
        if (!routeTargets.has(nested.route)) routeTargets.set(nested.route, {
          route: nested.route,
          sidebarName: item.sidebarName + " — alt sayfa",
          sourcePage: nested.pageFile,
          sourcePageFound: Boolean(nested.sourcePageFound),
          source: nested.source || null,
          nestedPages: [],
        });
      }
    }
  }
  const routeList = [...routeTargets.values()];
  const pageResults = [];
  const routeCaptures = [];

  for (let routeIndex = 0; routeIndex < routeList.length; routeIndex++) {
    const target = routeList[routeIndex];
    const route = target.route;
    const safeRouteKey = safeSlug(route.replace(/^\/dashboard\/?/, "") || "dashboard");
    const routeUrl = BASE_URL + route;
    const captureItems = [];
    let responseStatus = 0;
    let error = null;
    let facts = null;
    let source = target.source || null;

    try {
      const response = await page.goto(routeUrl, { waitUntil: "domcontentloaded", timeout: PAGE_TIMEOUT });
      responseStatus = response ? response.status() : 0;
      await page.waitForLoadState("networkidle", { timeout: 8000 }).catch(() => {});
      await sleep(850);
      await page.evaluate(() => document.fonts?.ready?.then(() => true)).catch(() => {});
      if (responseStatus >= 400) throw new Error(statusLabel(responseStatus));
      const currentPath = new URL(page.url()).pathname;
      if (/\/(login|giris|signin)\/?$/i.test(currentPath)) {
        throw new Error("Demo oturumu bu sayfada geçerli değil; giriş ekranına yönlendirildi.");
      }

      facts = await collectPageFacts(page);
      if (!facts.bodyText || facts.bodyText.length < 30) {
        throw new Error("Sayfa açıldı ancak anlamlı içerik görünmüyor.");
      }

      await saveScreenshot(
        page, episodeId, safeRouteKey, "overview",
        facts.headings[0] || target.sidebarName || route,
        facts.bodyText.slice(0, 360),
        captureItems, "overview"
      );

      // Capture meaningful scroll positions without clicking controls or changing data.
      const maxScroll = Math.max(0, facts.scrollHeight - VIEWPORT.height);
      if (maxScroll > 420) {
        const scrollStops = Math.max(1, MAX_SCROLL_STATES_PER_ROUTE - 1);
        const positions = unique(Array.from(
          { length: scrollStops },
          (_, index) => Math.round(maxScroll * (index + 1) / scrollStops)
        ));
        for (let i = 0; i < positions.length; i++) {
          await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), positions[i]);
          await sleep(300);
          const scrollFacts = await collectPageFacts(page);
          await saveScreenshot(
            page, episodeId, safeRouteKey, "scroll-" + (i + 1),
            "Sayfa devamı " + (i + 1),
            scrollFacts.bodyText.slice(0, 300),
            captureItems, "scroll"
          );
        }
        await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      }

      // Tabs are state-only navigation. Capture each tab panel after activation.
      const tabs = page.locator('[role="tab"]');
      const tabCount = Math.min(await tabs.count().catch(() => 0), MAX_TABS_PER_ROUTE);
      for (let i = 0; i < tabCount; i++) {
        const tab = tabs.nth(i);
        if (!(await tab.isVisible().catch(() => false))) continue;
        const label = normalize(await tab.innerText().catch(() => "")) ||
          normalize(await tab.getAttribute("aria-label").catch(() => "")) || "Sekme " + (i + 1);
        await tab.click({ timeout: 5000 }).catch(() => null);
        await sleep(450);
        const tabFacts = await collectPageFacts(page);
        await saveScreenshot(
          page, episodeId, safeRouteKey, "tab-" + (i + 1) + "-" + safeSlug(label),
          "Sekme: " + label,
          tabFacts.bodyText.slice(0, 340),
          captureItems, "tab"
        );
      }

      // Only click source-verified state setters. Form submits and mutations stay blocked.
      const safeOpeners = unique([...(source?.stateOpeners || []), ...(source?.modalTriggers || [])]).slice(0, MAX_MODAL_OPENERS_PER_ROUTE);
      for (let i = 0; i < safeOpeners.length; i++) {
        const label = safeOpeners[i];
        const candidate = page.getByRole("button", { name: label, exact: false }).first();
        if (!(await candidate.isVisible().catch(() => false))) continue;
        const beforeDialogs = await page.locator('[role="dialog"],[role="alertdialog"]').count().catch(() => 0);
        const bodyBefore = normalize(await page.locator("body").innerText().catch(() => ""));
        const fieldsBefore = await collectPageFacts(page).then((value) => value.formFields || []).catch(() => []);
        const didClick = await candidate.click({ timeout: 5000 }).then(() => true).catch(() => false);
        if (!didClick) continue;
        await sleep(450);
        const dialog = page.locator('[role="dialog"]:visible,[role="alertdialog"]:visible').first();
        const dialogVisible = await dialog.isVisible().catch(() => false);
        const flyout = page.locator('[role="menu"]:visible,[role="listbox"]:visible,[data-radix-popper-content-wrapper]:visible').first();
        const flyoutVisible = await flyout.isVisible().catch(() => false);
        if (dialogVisible) {
          const dialogText = normalize(await dialog.innerText().catch(() => ""));
          const modalLabel = normalize(await dialog.locator("h1,h2,h3,[role=heading]").first().innerText().catch(() => "")) || label;
          const fields = await dialog.locator("input,textarea,select,[role=combobox]").evaluateAll((elements) =>
            elements.map((el) => ({
              placeholder: el.getAttribute("placeholder") || "",
              type: el.getAttribute("type") || el.tagName.toLowerCase(),
              required: Boolean(el.required || el.getAttribute("aria-required") === "true"),
            }))
          ).catch(() => []);
          await saveScreenshot(
            page, episodeId, safeRouteKey, "modal-" + (i + 1) + "-" + safeSlug(modalLabel),
            "Pencere: " + modalLabel,
            (dialogText + (fields.length ? " | Form alanları: " + JSON.stringify(fields) : "")).slice(0, 600),
            captureItems, "modal"
          );
        } else if (flyoutVisible) {
          const flyoutText = normalize(await flyout.innerText().catch(() => ""));
          await saveScreenshot(
            page, episodeId, safeRouteKey, "flyout-" + (i + 1) + "-" + safeSlug(label),
            "Menü / Seçenek: " + label,
            flyoutText.slice(0, 420),
            captureItems, "flyout"
          );
        } else {
          const afterDialogs = await page.locator('[role="dialog"],[role="alertdialog"]').count().catch(() => 0);
          const bodyText = normalize(await page.locator("body").innerText().catch(() => ""));
          const visibleFields = await collectPageFacts(page).then((value) => value.formFields || []).catch(() => []);
          const fieldSummary = visibleFields.length
            ? " | Görünen alanlar: " + JSON.stringify(visibleFields.slice(-24))
            : "";
          const visibleChange = bodyText !== bodyBefore || JSON.stringify(visibleFields) !== JSON.stringify(fieldsBefore);
          const stateKind = afterDialogs > beforeDialogs ? "modal" : visibleChange ? "panel" : "action";
          const stateLabel = afterDialogs > beforeDialogs
            ? "Pencere / Panel: "
            : visibleChange ? "Açılan arayüz durumu: " : "Tıklanan işlem (görünür değişiklik yok): ";
          const stateDetail = visibleChange
            ? bodyText.slice(-520) + fieldSummary
            : "Kaynak kodunda tanımlı güvenli arayüz tetikleyicisi tıklandı; tarayıcıda görünür metin veya form alanı değişikliği saptanmadı." + fieldSummary;
          await saveScreenshot(
            page, episodeId, safeRouteKey, "panel-" + (i + 1) + "-" + safeSlug(label),
            stateLabel + label,
            stateDetail.slice(0, 900),
            captureItems,
            stateKind
          );
        }
        await page.keyboard.press("Escape").catch(() => {});
        await sleep(180);
      }

      // Discover and capture actual non-parameter child pages linked from the page (read only).
      const childLinks = (facts.links || [])
        .filter((link) => link.href.startsWith(route.replace(/\/$/, "") + "/"))
        .filter((link) => !/\b(delete|remove|logout|sil|cikis)\b/i.test(link.href + " " + link.label))
        .slice(0, 20);
      for (let i = 0; i < childLinks.length; i++) {
        const childUrl = new URL(childLinks[i].href, BASE_URL);
        if (childUrl.origin !== new URL(BASE_URL).origin) continue;
        try {
          const childResponse = await page.goto(childUrl.toString(), { waitUntil: "domcontentloaded", timeout: PAGE_TIMEOUT });
          if (childResponse && childResponse.status() < 400) {
            await sleep(500);
            const childFacts = await collectPageFacts(page);
            if (childFacts.bodyText.length > 50) {
              await saveScreenshot(
                page, episodeId, safeRouteKey, "detail-" + (i + 1),
                "Alt görünüm: " + (childFacts.headings[0] || childLinks[i].label || childLinks[i].href),
                childFacts.bodyText.slice(0, 340),
                captureItems, "detail"
              );
            }
          }
        } catch {
          // A detail route with unavailable demo data is recorded below as source-only coverage.
        }
      }

      // Restore the page route for consistent result metadata.
      await page.goto(routeUrl, { waitUntil: "domcontentloaded", timeout: PAGE_TIMEOUT }).catch(() => {});
      const finalFacts = await collectPageFacts(page).catch(() => facts);
      facts = finalFacts;
    } catch (caught) {
      error = caught instanceof Error ? caught.message : String(caught);
    }

    const result = {
      route,
      sidebarName: target.sidebarName || route,
      sourcePage: target.sourcePage || null,
      sourcePageFound: Boolean(target.sourcePageFound),
      adminOnly: Boolean(target.adminOnly),
      devOnly: Boolean(target.devOnly),
      responseStatus,
      success: !error && captureItems.length > 0,
      error,
      facts: facts ? {
        title: facts.title,
        headings: facts.headings,
        tabs: facts.tabs,
        buttons: facts.buttons,
        tableHeaders: facts.tableHeaders,
        formFields: facts.formFields,
        links: facts.links.slice(0, 40),
        bodyText: facts.bodyText.slice(0, 9000),
        scrollHeight: facts.scrollHeight,
      } : null,
      sourceEvidence: source ? {
        sourceFiles: source.sourceFiles || [],
        tabs: source.tabs || [],
        modalTitles: source.modalTitles || [],
        modalComponents: source.modalComponents || [],
        modalTriggers: source.modalTriggers || [],
        safeOpeners: source.stateOpeners || [],
        workflowEvidence: source.workflowEvidence || [],
        headings: source.headings || [],
        buttons: source.buttons || [],
      } : null,
      captures: captureItems,
    };
    pageResults.push(result);
    routeCaptures.push(...captureItems);
    console.log("[" + (routeIndex + 1) + "/" + routeList.length + "] " + route + " — " + (result.success ? captureItems.length + " görüntü" : "ATLANDI: " + (error || "görüntü alınamadı")));
  }

  await browser.close();

  const output = {
    generatedAt: new Date().toISOString(),
    baseUrl: BASE_URL,
    episode: discovery.episode,
    authenticatedDemo: true,
    readOnly: true,
    viewport: VIEWPORT,
    routeCount: routeList.length,
    successfulRouteCount: pageResults.filter((item) => item.success).length,
    failedRouteCount: pageResults.filter((item) => !item.success).length,
    captureCount: routeCaptures.length,
    coverageComplete: pageResults.every((item) => item.success && item.sourcePageFound),
    inaccessibleRoutes: pageResults.filter((item) => !item.success).map((item) => ({
      route: item.route,
      sidebarName: item.sidebarName,
      adminOnly: item.adminOnly,
      devOnly: item.devOnly,
      reason: item.error || "unavailable",
    })),
    sourceRoutesMissing: pageResults.filter((item) => !item.sourcePageFound).map((item) => item.route),
    pages: pageResults,
    captures: routeCaptures,
    warnings: pageResults.filter((item) => !item.success || !item.sourcePageFound).map((item) =>
      item.route + ": " + (!item.sourcePageFound ? "source page not discovered; " : "") + (item.error || (!item.success ? "unavailable" : ""))
    ),
  };
  await writeJson(CAPTURE_FILE, output);
  const reportLines = [
    "# Live UI capture report — " + discovery.episode.sidebarTitle,
    "",
    "Demo: " + BASE_URL,
    "Mode: read-only (GET/HEAD/OPTIONS requests only after authentication)",
    "Captured: " + routeCaptures.length + " UI states across " + output.successfulRouteCount + "/" + routeList.length + " routes",
    "",
  ];
  for (const item of pageResults) {
    reportLines.push("## " + item.sidebarName + " — " + item.route);
    reportLines.push("");
    reportLines.push("- Result: " + (item.success ? "captured" : "skipped / inaccessible"));
    if (item.error) reportLines.push("- Note: " + item.error);
    reportLines.push("- Live tabs: " + ((item.facts?.tabs || []).join(", ") || "not detected"));
    reportLines.push("- Source tabs: " + ((item.sourceEvidence?.tabs || []).join(", ") || "not detected"));
    reportLines.push("- Modal titles: " + ((item.sourceEvidence?.modalTitles || []).join(", ") || "not detected"));
    reportLines.push("- Source action handlers: " + ((item.sourceEvidence?.workflowEvidence || []).map((entry) =>
      entry.label + " [" + entry.event + " → " + entry.handlerName + "]"
    ).join("; ") || "not detected"));
    reportLines.push("- Opened UI states: " + item.captures.map((capture) => capture.label).join("; "));
    reportLines.push("");
  }
  await fs.writeFile(path.join(TRAINING_DIR_FOR_REPORT, "capture-report.md"), reportLines.join("\n"), "utf8");
  if (output.successfulRouteCount === 0) {
    throw new Error("Hiçbir modül ekranı yakalanamadı. Canlı demo erişimini ve demo oturumunu kontrol et.");
  }
  console.log("Captured " + routeCaptures.length + " UI states from " + output.successfulRouteCount + "/" + routeList.length + " routes.");
}

main().catch((error) => {
  console.error("Training UI capture failed:", error.stack || error.message);
  process.exitCode = 1;
});
