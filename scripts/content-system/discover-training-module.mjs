import fs from "node:fs/promises";
import path from "node:path";
import ts from "typescript";
import { readJson, writeJson, ensureDir, dateInTimezone } from "./lib/common.mjs";

const ROOT = process.cwd();
const SOURCE_ROOT = path.resolve(process.env.SUNUM_ERP_SOURCE_DIR || "sunumerp-source");
const SERIES_PATH = path.join(ROOT, "content-system/training-series.json");
const OUTPUT_DIR = path.join(ROOT, "out/training");

const ROUTE_LABELS = {
  "/dashboard": "Genel Özet",
  "/dashboard/takvim": "Takvim",
  "/dashboard/todos": "Yapılacaklar ve Görevler",
  "/dashboard/notes": "Notlar",
  "/dashboard/orders": "Siparişler",
  "/dashboard/b2b": "B2B Satış ve İş Ortakları",
  "/dashboard/customers": "Müşteriler",
  "/dashboard/leads": "Potansiyel Müşteriler",
  "/dashboard/cargo": "Kargo ve Lojistik",
  "/dashboard/stok": "Stok Kartları ve Envanter",
  "/dashboard/wms": "Depo Operasyonları ve Sayım (WMS)",
  "/dashboard/satinalma": "Satın Alma ve Tedarik",
  "/dashboard/omnichannel": "Çok Kanallı Satış ve Sevkiyat",
  "/dashboard/stok-ai": "Stok AI Analiz ve Ayarlar",
  "/dashboard/projects": "Projeler",
  "/dashboard/tasks": "Görevler",
  "/dashboard/personel-denetim": "Personel Denetimi",
  "/dashboard/personel-denetim/gun-sonu": "Gün Sonu Raporu",
  "/dashboard/personel-denetim/musteri-talepleri": "Müşteri Talepleri",
  "/dashboard/files": "Dosyalar",
  "/dashboard/sosyal-medya": "Sosyal Medya",
  "/dashboard/icerik-takvimi": "İçerik Takvimi",
  "/dashboard/ajans-kutuphanesi": "Ajans Kütüphanesi",
  "/dashboard/icerik-magazasi": "İçerik Mağazası",
  "/dashboard/finance": "Finans",
  "/dashboard/hesaplama-araci": "Hesaplama Aracı",
  "/dashboard/hr": "İnsan Kaynakları",
  "/dashboard/personel-talepleri": "Personel Talepleri",
  "/dashboard/chat": "İletişim ve Sohbet",
  "/dashboard/announcements": "Duyurular",
  "/dashboard/sss": "SSS ve Yardım",
  "/dashboard/branches": "Şubeler",
  "/dashboard/users": "Kullanıcılar",
  "/dashboard/support-tickets": "Destek Talepleri",
  "/dashboard/trash": "Geri Dönüşüm Kutusu",
  "/dashboard/developer-console": "Geliştirici Konsolu",
  "/dashboard/settings": "Sistem Ayarları",
};

function readString(node) {
  if (!node) return "";
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text;
  return "";
}

function property(objectNode, name) {
  if (!objectNode || !ts.isObjectLiteralExpression(objectNode)) return null;
  return objectNode.properties.find((p) =>
    ts.isPropertyAssignment(p) &&
    (p.name.getText().replace(/^["']|["']$/g, "") === name)
  ) || null;
}

function propertyValue(objectNode, name) {
  const p = property(objectNode, name);
  return p ? p.initializer : null;
}

function findReturnedArray(node) {
  if (!node) return null;
  if (ts.isArrayLiteralExpression(node)) return node;
  if (ts.isArrowFunction(node)) {
    if (ts.isArrayLiteralExpression(node.body)) return node.body;
    if (ts.isBlock(node.body)) {
      for (const statement of node.body.statements) {
        if (ts.isReturnStatement(statement) && ts.isArrayLiteralExpression(statement.expression)) {
          return statement.expression;
        }
      }
    }
  }
  return null;
}

function extractSidebarCategories(layoutText) {
  const source = ts.createSourceFile("layout.tsx", layoutText, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
  let declaration = null;
  function visit(node) {
    if (ts.isVariableDeclaration(node) && node.name.getText(source) === "rawCategories") {
      declaration = node;
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  if (!declaration || !declaration.initializer || !ts.isCallExpression(declaration.initializer)) {
    throw new Error("Could not locate rawCategories in app/dashboard/layout.tsx.");
  }
  const array = findReturnedArray(declaration.initializer.arguments[0]);
  if (!array) throw new Error("Could not parse the sidebar category array.");
  return array.elements.filter(ts.isObjectLiteralExpression).map((category) => {
    const id = readString(propertyValue(category, "id"));
    const itemsNode = propertyValue(category, "items");
    const items = itemsNode && ts.isArrayLiteralExpression(itemsNode)
      ? itemsNode.elements.filter(ts.isObjectLiteralExpression).map((item) => ({
          name: readString(propertyValue(item, "name")) ||
            ROUTE_LABELS[readString(propertyValue(item, "href"))] ||
            propertyValue(item, "name")?.getText(source) || "",
          href: readString(propertyValue(item, "href")),
          adminOnly: propertyValue(item, "adminOnly")?.kind === ts.SyntaxKind.TrueKeyword,
          devOnly: propertyValue(item, "devOnly")?.kind === ts.SyntaxKind.TrueKeyword,
          isLogout: propertyValue(item, "isLogout")?.kind === ts.SyntaxKind.TrueKeyword,
        })).filter((item) => item.href && !item.isLogout)
      : [];
    return { id, items };
  }).filter((category) => category.id);
}

async function walkFiles(directory) {
  const result = [];
  const entries = await fs.readdir(directory, { withFileTypes: true });
  for (const entry of entries) {
    const full = path.join(directory, entry.name);
    if (entry.isDirectory()) result.push(...await walkFiles(full));
    else if (/\.(tsx?|jsx?)$/i.test(entry.name) && !/\.d\.ts$/i.test(entry.name)) result.push(full);
  }
  return result;
}

function routeFromPageFile(file) {
  const relative = path.relative(path.join(SOURCE_ROOT, "app"), file).replace(/\\/g, "/");
  let route = relative.replace(/\/page\.(tsx?|jsx?)$/i, "");
  if (route === relative) return null;
  route = route.split("/").filter((part) => !(part.startsWith("(") && part.endsWith(")")))
    .map((part) => part.startsWith("[") && part.endsWith("]") ? ":" + part.slice(1, -1) : part)
    .join("/");
  return "/" + route;
}

function jsxText(node) {
  if (!node) return "";
  if (ts.isJsxText(node)) return node.getText().replace(/\s+/g, " ").trim();
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) return node.text.trim();
  if (ts.isJsxExpression(node) && node.expression) {
    if (ts.isStringLiteral(node.expression) || ts.isNoSubstitutionTemplateLiteral(node.expression)) {
      return node.expression.text.trim();
    }
    return "";
  }
  if (ts.isJsxElement(node)) return node.children.map(jsxText).filter(Boolean).join(" ");
  if (ts.isJsxFragment(node)) return node.children.map(jsxText).filter(Boolean).join(" ");
  return "";
}

function jsxAttribute(opening, name) {
  const attrs = opening.attributes?.properties || [];
  for (const attr of attrs) {
    if (ts.isJsxAttribute(attr) && attr.name.getText() === name) return attr.initializer;
  }
  return null;
}

function attributeText(initializer) {
  if (!initializer) return "";
  if (ts.isStringLiteral(initializer)) return initializer.text;
  if (ts.isJsxExpression(initializer) && initializer.expression) return initializer.expression.getText();
  return "";
}

function extractLocalFunctionMap(source) {
  const functions = new Map();
  function visit(node) {
    if (ts.isFunctionDeclaration(node) && node.name && node.body) {
      functions.set(node.name.text, node.body.getText(source));
    }
    if (ts.isVariableDeclaration(node) && ts.isIdentifier(node.name) && node.initializer &&
      (ts.isArrowFunction(node.initializer) || ts.isFunctionExpression(node.initializer))) {
      functions.set(node.name.text, node.initializer.body.getText(source));
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return functions;
}

function isSafeStateOpener(handler, localFunctions) {
  if (!handler) return false;
  const visited = new Set();
  let hasOpeningSetter = false;

  function inspect(text, depth = 0) {
    if (!text || depth > 5) return false;
    if (/\b(fetch|axios|router|navigate|delete|remove|submit|save|create|update|post|put|patch|mutate|request|toast|confirm|alert)\b/i.test(text)) {
      return false;
    }
    if (/\bset[A-Za-z0-9_$]*(?:Open|Modal|Drawer|Dialog|Popover|Expanded|Visible)[A-Za-z0-9_$]*\s*\(\s*true\s*\)/.test(text)) {
      hasOpeningSetter = true;
    }
    const calls = [...text.matchAll(/\b([A-Za-z_$][A-Za-z0-9_$]*)\s*\(/g)].map((m) => m[1]);
    for (const name of calls) {
      if (name.startsWith("set")) continue;
      if (!localFunctions.has(name) || visited.has(name)) return false;
      visited.add(name);
      if (!inspect(localFunctions.get(name), depth + 1)) return false;
    }
    const directIdentifier = text.trim().match(/^([A-Za-z_$][A-Za-z0-9_$]*)$/);
    if (directIdentifier && !directIdentifier[1].startsWith("set")) {
      const name = directIdentifier[1];
      if (!localFunctions.has(name) || visited.has(name)) return false;
      visited.add(name);
      if (!inspect(localFunctions.get(name), depth + 1)) return false;
    }
    return calls.length > 0 || Boolean(directIdentifier);
  }
  return inspect(handler) && hasOpeningSetter;
}

function extractFileEvidence(filePath, sourceText) {
  const source = ts.createSourceFile(filePath, sourceText, ts.ScriptTarget.Latest, true, filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
  const evidence = { tabs: [], modalComponents: [], modalTitles: [], modalTriggers: [], stateOpeners: [], buttons: [], headings: [], workflowEvidence: [] };
  const localFunctions = extractLocalFunctionMap(source);
  const add = (array, value) => {
    const normalized = String(value || "").replace(/\s+/g, " ").trim();
    if (normalized && normalized.length <= 180 && !array.includes(normalized)) array.push(normalized);
  };
  const addWorkflowEvidence = (initializer, event, label) => {
    if (!initializer || !ts.isJsxExpression(initializer) || !initializer.expression) return;
    const expression = initializer.expression;
    let handlerName = "";
    let handlerBody = "";
    if (ts.isIdentifier(expression)) {
      handlerName = expression.text;
      handlerBody = localFunctions.get(handlerName) || "";
    } else if (ts.isPropertyAccessExpression(expression)) {
      handlerName = expression.name.text;
      handlerBody = localFunctions.get(handlerName) || "";
    } else if (ts.isArrowFunction(expression) || ts.isFunctionExpression(expression)) {
      handlerBody = expression.body.getText(source);
    } else {
      handlerBody = expression.getText(source);
    }
    if (!handlerBody && !handlerName) return;
    const safeSnippet = handlerBody
      .replace(/\/\*[\s\S]*?\*\//g, " ")
      .replace(/\/\/.*$/gm, " ")
      .replace(/(["']?(?:api[_-]?key|secret|password|authorization|access[_-]?token|refresh[_-]?token)["']?\s*[:=]\s*)[^,;\n}]+/ig, '$1"[REDACTED]"')
      .replace(/\b(?:AIza[0-9A-Za-z_-]{20,}|ghp_[0-9A-Za-z]{20,}|github_pat_[0-9A-Za-z_]{20,}|sk-[0-9A-Za-z_-]{20,})\b/g, "[REDACTED]")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 1200);
    const key = event + "|" + handlerName + "|" + label;
    if (!evidence.workflowEvidence.some((item) => item.key === key)) {
      evidence.workflowEvidence.push({
        key,
        event,
        label: String(label || "").slice(0, 140),
        handlerName: handlerName || "inline handler",
        source: safeSnippet,
      });
    }
  };
  function visit(node) {
    if (ts.isJsxElement(node)) {
      const tag = node.openingElement.tagName.getText(source);
      const label = node.children.map(jsxText).filter(Boolean).join(" ").trim();
      const aria = attributeText(jsxAttribute(node.openingElement, "aria-label"));
      const title = attributeText(jsxAttribute(node.openingElement, "title"));
      if (/(^|\.)(TabsTrigger|TabTrigger)$/.test(tag)) add(evidence.tabs, label || aria || title);
      if (/(DialogTitle|SheetTitle|DrawerTitle|AlertDialogTitle)$/.test(tag)) add(evidence.modalTitles, label);
      if (/(Dialog|Sheet|Drawer|Modal|AlertDialog|Popover|DropdownMenu)$/.test(tag)) add(evidence.modalComponents, tag);
      if (/(DialogTrigger|SheetTrigger|DrawerTrigger|AlertDialogTrigger|PopoverTrigger|DropdownMenuTrigger)$/.test(tag)) {
        add(evidence.modalTriggers, label || aria || title);
      }
      if (/(^|\.)(h1|h2|h3)$/.test(tag)) add(evidence.headings, label);
      if (/(^|\.)(button|Button|DialogTrigger|SheetTrigger|DrawerTrigger|AlertDialogTrigger|PopoverTrigger|DropdownMenuItem)$/.test(tag)) {
        const handlerNode = jsxAttribute(node.openingElement, "onClick");
        const handler = attributeText(handlerNode);
        const buttonLabel = label || aria || title;
        if (buttonLabel) add(evidence.buttons, buttonLabel);
        if (buttonLabel) addWorkflowEvidence(handlerNode, "onClick", buttonLabel);
        if (buttonLabel && isSafeStateOpener(handler, localFunctions)) {
          add(evidence.stateOpeners, buttonLabel);
        }
      }
      if (/(^|\.)form$/.test(tag)) {
        addWorkflowEvidence(jsxAttribute(node.openingElement, "onSubmit"), "onSubmit", label || "Form gönderimi");
      }
    } else if (ts.isJsxSelfClosingElement(node)) {
      const tag = node.tagName.getText(source);
      const aria = attributeText(jsxAttribute(node, "aria-label"));
      const title = attributeText(jsxAttribute(node, "title"));
      if (/(DialogTrigger|SheetTrigger|DrawerTrigger|AlertDialogTrigger|PopoverTrigger|DropdownMenuTrigger)$/.test(tag)) {
        add(evidence.modalTriggers, aria || title);
      }
      if (/(Dialog|Sheet|Drawer|Modal|AlertDialog|Popover|DropdownMenu)$/.test(tag)) add(evidence.modalComponents, tag);
      if (/(^|\.)(button|Button|DialogTrigger|SheetTrigger|DrawerTrigger|AlertDialogTrigger|PopoverTrigger|DropdownMenuItem)$/.test(tag)) {
        const handlerNode = jsxAttribute(node, "onClick");
        const handler = attributeText(handlerNode);
        const buttonLabel = aria || title;
        if (buttonLabel) add(evidence.buttons, buttonLabel);
        if (buttonLabel) addWorkflowEvidence(handlerNode, "onClick", buttonLabel);
        if (buttonLabel && isSafeStateOpener(handler, localFunctions)) add(evidence.stateOpeners, buttonLabel);
      }
    }
    ts.forEachChild(node, visit);
  }
  visit(source);
  return evidence;
}

function resolveLocalImport(specifier, importer) {
  let base;
  if (specifier.startsWith("@/")) base = path.join(SOURCE_ROOT, specifier.slice(2));
  else if (specifier.startsWith(".")) base = path.resolve(path.dirname(importer), specifier);
  else return null;
  const candidates = [
    base, base + ".tsx", base + ".ts", base + ".jsx", base + ".js",
    path.join(base, "index.tsx"), path.join(base, "index.ts"),
  ];
  return candidates.find((candidate) => {
    try { return requireStat(candidate); } catch { return false; }
  }) || null;
}

function requireStat(file) {
  return fsSyncStat(file);
}
import fsSync from "node:fs";
function fsSyncStat(file) {
  return fsSync.statSync(file).isFile();
}

async function collectSourceBundle(entryFile, limit = 90) {
  const visited = new Set();
  const queue = [entryFile];
  const combined = { tabs: [], modalComponents: [], modalTitles: [], modalTriggers: [], stateOpeners: [], buttons: [], headings: [], workflowEvidence: [], sourceFiles: [] };
  while (queue.length && visited.size < limit) {
    const file = queue.shift();
    if (!file || visited.has(file)) continue;
    visited.add(file);
    let sourceText = "";
    try { sourceText = await fs.readFile(file, "utf8"); } catch { continue; }
    combined.sourceFiles.push(path.relative(SOURCE_ROOT, file).replace(/\\/g, "/"));
    const evidence = extractFileEvidence(file, sourceText);
    for (const key of ["tabs", "modalComponents", "modalTitles", "modalTriggers", "stateOpeners", "buttons", "headings"]) {
      for (const value of evidence[key]) {
        if (!combined[key].includes(value)) combined[key].push(value);
      }
    }
    for (const item of evidence.workflowEvidence) {
      if (combined.workflowEvidence.length < 40 &&
        !combined.workflowEvidence.some((existing) => existing.key === item.key)) {
        combined.workflowEvidence.push(item);
      }
    }
    const source = ts.createSourceFile(file, sourceText, ts.ScriptTarget.Latest, true, file.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS);
    function imports(node) {
      if (ts.isImportDeclaration(node) && node.moduleSpecifier && ts.isStringLiteral(node.moduleSpecifier)) {
        const resolved = resolveLocalImport(node.moduleSpecifier.text, file);
        if (resolved && !visited.has(resolved)) queue.push(resolved);
      }
      ts.forEachChild(node, imports);
    }
    imports(source);
  }
  return combined;
}

async function main() {
  const series = await readJson(SERIES_PATH);
  const requestedId = process.env.TRAINING_MODULE_ID || "";
  const today = process.env.CONTENT_DATE || dateInTimezone("Europe/Istanbul");
  const episode = requestedId
    ? series.episodes.find((item) => item.moduleId === requestedId)
    : series.episodes.find((item) => item.status === "PENDING_DISCOVERY" && item.targetSunday <= today);
  if (!episode) {
    console.log("No pending training episode is scheduled for " + today + ".");
    if (process.env.GITHUB_OUTPUT) await fs.appendFile(process.env.GITHUB_OUTPUT, "render=false\n", "utf8");
    return;
  }
  if (!episode.sidebarCategoryId) throw new Error("Missing sidebarCategoryId in training-series.json for " + episode.moduleId);
  const layoutPath = path.join(SOURCE_ROOT, "app/dashboard/layout.tsx");
  const layoutText = await fs.readFile(layoutPath, "utf8");
  const categories = extractSidebarCategories(layoutText);
  const category = categories.find((item) => item.id === episode.sidebarCategoryId);
  if (!category) throw new Error("Sidebar category '" + episode.sidebarCategoryId + "' was not found in the latest Sunum ERP source.");
  const allFiles = await walkFiles(path.join(SOURCE_ROOT, "app/dashboard"));
  const pageFiles = allFiles.filter((file) => /\/page\.(tsx?|jsx?)$/i.test(file));
  const pages = pageFiles.map((file) => ({ file, route: routeFromPageFile(file) })).filter((item) => item.route);
  const selectedItems = category.items;
  const pageTargets = [];
  for (const item of selectedItems) {
    const direct = pages.filter((page) => page.route === item.href);
    const nested = pages.filter((page) => page.route.startsWith(item.href + "/"));
    const matches = [...direct, ...nested.filter((page) => !direct.some((d) => d.file === page.file))];
    pageTargets.push({
      sidebarName: item.name || item.href,
      route: item.href,
      adminOnly: item.adminOnly,
      devOnly: item.devOnly,
      sourcePageFound: direct.length > 0,
      pageFile: direct[0] ? path.relative(SOURCE_ROOT, direct[0].file).replace(/\\/g, "/") : null,
      nestedPages: nested.map((page) => ({
        route: page.route,
        pageFile: path.relative(SOURCE_ROOT, page.file).replace(/\\/g, "/"),
        isDynamic: page.route.includes(":"),
      })),
      matches,
    });
  }
  const routeRecords = [];
  for (const item of pageTargets) {
    const baseFile = item.pageFile ? path.join(SOURCE_ROOT, item.pageFile) : null;
    const nestedPages = [];
    for (const nested of item.nestedPages) {
      const nestedFile = path.join(SOURCE_ROOT, nested.pageFile);
      const nestedSource = await collectSourceBundle(nestedFile);
      nestedPages.push({
        ...nested,
        adminOnly: item.adminOnly,
        devOnly: item.devOnly,
        sourcePageFound: true,
        source: nestedSource,
      });
    }
    if (!baseFile) {
      routeRecords.push({
        route: item.route, sidebarName: item.sidebarName, adminOnly: item.adminOnly,
        devOnly: item.devOnly, sourcePageFound: false, source: null, nestedPages,
      });
      continue;
    }
    const source = await collectSourceBundle(baseFile);
    routeRecords.push({
      route: item.route,
      sidebarName: item.sidebarName,
      adminOnly: item.adminOnly,
      devOnly: item.devOnly,
      sourcePageFound: true,
      sourcePage: item.pageFile,
      source,
      nestedPages,
    });
  }
  const output = {
    generatedAt: new Date().toISOString(),
    sourceRepository: "rezervix/sunumerp",
    sourceBranch: "main",
    sourceRoot: path.relative(ROOT, SOURCE_ROOT).replace(/\\/g, "/"),
    episode: {
      moduleId: episode.moduleId,
      sidebarTitle: episode.sidebarTitle,
      targetSunday: episode.targetSunday,
      sidebarCategoryId: episode.sidebarCategoryId,
    },
    sidebarCategoryItemCount: category.items.length,
    sidebarRoutes: category.items,
    pages: routeRecords,
    warnings: routeRecords.filter((item) => !item.sourcePageFound).map((item) => "Sidebar route has no matching Next.js page file: " + item.route),
  };
  await ensureDir(OUTPUT_DIR);
  await writeJson(path.join(OUTPUT_DIR, "discovery.json"), output);
  const lines = [
    "# Source discovery — " + episode.sidebarTitle,
    "",
    "Date: " + today,
    "",
    "Sidebar items: " + category.items.length,
    "",
  ];
  for (const item of routeRecords) {
    lines.push("## " + item.sidebarName + " (" + item.route + ")");
    lines.push("");
    lines.push("- Source page: " + (item.sourcePage || "NOT FOUND"));
    lines.push("- Tabs: " + ((item.source && item.source.tabs.join(", ")) || "No static tab triggers detected"));
    lines.push("- Dialog/modal components: " + ((item.source && item.source.modalComponents.join(", ")) || "Not detected"));
    lines.push("- Modal titles: " + ((item.source && item.source.modalTitles.join(", ")) || "Not detected"));
    lines.push("- Safe modal openers: " + ((item.source && item.source.stateOpeners.join(", ")) || "Not detected"));
    lines.push("- Nested pages: " + (item.nestedPages.map((n) => n.route).join(", ") || "None"));
    lines.push("");
  }
  await fs.writeFile(path.join(OUTPUT_DIR, "source-report.md"), lines.join("\n"), "utf8");
  if (process.env.GITHUB_OUTPUT) {
    await fs.appendFile(process.env.GITHUB_OUTPUT, "render=true\nmodule_id=" + episode.moduleId + "\nmodule_title=" + episode.sidebarTitle.replace(/\n/g, " ") + "\n", "utf8");
  }
  console.log("Discovered " + category.items.length + " sidebar routes and " + routeRecords.filter((item) => item.sourcePageFound).length + " source pages for " + episode.moduleId + ".");
}

main().catch((error) => {
  console.error("Training source discovery failed:", error.stack || error.message);
  process.exitCode = 1;
});
