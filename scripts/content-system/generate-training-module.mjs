import fs from "node:fs/promises";
import path from "node:path";
import {
  ensureDir,
  durationSeconds,
  loadProductClaims,
  parseJsonFromModel,
  readJson,
  safeSlug,
  writeJson,
} from "./lib/common.mjs";
import { generateGroundedJson } from "./lib/gemini.mjs";
import {
  getElevenLabsUsage,
  preflightCharacters,
  resolveVoiceProfile,
  synthesizeSpeech,
} from "./lib/elevenlabs.mjs";

const ROOT = process.cwd();
const CAPTURE_FILE = path.join(ROOT, "out/training/captures.json");
const DISCOVERY_FILE = path.join(ROOT, "out/training/discovery.json");
const TRAINING_DIR = path.join(ROOT, "out/training");
const AUDIO_PUBLIC_DIR = path.join(ROOT, "public/audio/training");
const FPS = 30;
const MUSIC_FILE = "assets/audio/v4/music/bg_tech_full.mp3";
const LOGO_FILE = "assets/logo/sunum-erp-logo.png";

function normalize(value) {
  return String(value || "").replace(/\s+/g, " ").trim();
}

function mustString(value, field, max = 5000) {
  const text = normalize(value);
  if (!text) throw new Error("Gemini response is missing required field: " + field);
  return text.slice(0, max);
}

function splitSentences(text) {
  return normalize(text).match(/[^.!?]+[.!?]+|[^.!?]+$/g)?.map((part) => part.trim()).filter(Boolean) || [normalize(text)];
}

function formatSrtTime(seconds) {
  const ms = Math.max(0, Math.round(seconds * 1000));
  const hh = String(Math.floor(ms / 3600000)).padStart(2, "0");
  const mm = String(Math.floor((ms % 3600000) / 60000)).padStart(2, "0");
  const ss = String(Math.floor((ms % 60000) / 1000)).padStart(2, "0");
  const mmm = String(ms % 1000).padStart(3, "0");
  return hh + ":" + mm + ":" + ss + "," + mmm;
}

function sentenceWeight(sentence) {
  return Math.max(12, normalize(sentence).length);
}

function makeSrt(project, audioDurations) {
  let cursorFrames = 0;
  const entries = [];
  let index = 1;
  for (let i = 0; i < project.scenes.length; i++) {
    const scene = project.scenes[i];
    const narration = scene.__narration || "";
    const duration = audioDurations[i] || scene.durationFrames / FPS;
    if (narration) {
      const sentences = splitSentences(narration);
      const totalWeight = sentences.reduce((sum, sentence) => sum + sentenceWeight(sentence), 0);
      let local = 0;
      for (const sentence of sentences) {
        const partDuration = duration * sentenceWeight(sentence) / totalWeight;
        entries.push({
          index: index++,
          start: cursorFrames / FPS + local,
          end: cursorFrames / FPS + local + partDuration,
          text: sentence,
        });
        local += partDuration;
      }
    }
    cursorFrames += scene.durationFrames;
    if (i < project.scenes.length - 1) cursorFrames -= project.meta.transitionDurationFrames;
  }
  return entries.map((entry) =>
    entry.index + "\n" +
    formatSrtTime(entry.start) + " --> " + formatSrtTime(entry.end) + "\n" +
    entry.text + "\n"
  ).join("\n");
}

function buildPrompt(discovery, capture, claims, usage) {
  const routes = capture.pages.filter((page) => page.success).map((page) => ({
    route: page.route,
    sidebarName: page.sidebarName,
    pageTitle: page.facts?.title || "",
    headings: page.facts?.headings || [],
    visibleTabs: page.facts?.tabs || [],
    tableHeaders: page.facts?.tableHeaders || [],
    sourceTabs: page.sourceEvidence?.tabs || [],
    sourceModalTitles: page.sourceEvidence?.modalTitles || [],
    sourceModalTriggers: page.sourceEvidence?.modalTriggers || [],
    sourceWorkflowHandlers: (page.sourceEvidence?.workflowEvidence || []).slice(0, 24),
    sourceFiles: (page.sourceEvidence?.sourceFiles || []).slice(0, 35),
    visibleFormFields: page.facts?.formFields || [],
    buttons: (page.facts?.buttons || []).slice(0, 45),
    captures: page.captures.map((item) => ({
      id: item.id,
      kind: item.kind,
      label: item.label,
      detail: item.detail,
    })),
    visiblePageText: (page.facts?.bodyText || "").slice(0, 2200),
  }));
  return {
    system: [
      "Sen kıdemli bir Türkçe kurumsal yazılım eğitmeni, ERP ürün uzmanı ve teknik dokümantasyon yazarı olarak çalışıyorsun.",
      "Yalnızca verilen güncel kaynak kodu göstergeleri ve canlı demo ekran kanıtlarıyla desteklenen özellikleri anlat.",
      "Ekranda görünmeyen bir özelliği varmış gibi anlatma; işlevi belirsiz bir butonun ne yaptığını tahmin etme.",
      "Örnek/demo verilerini gerçek müşteri, işletme performansı veya sonuç gibi sunma.",
      "Üçüncü taraf entegrasyonların canlı olduğunu, ödeme/finans/lojistik işlemlerinin gerçekten tamamlandığını kanıt olmadan iddia etme.",
      "Her route için verilen tüm capture kayıtlarını, sekmeleri ve kaynakta tespit edilen modalları anlatımda kapsa. Bir ekranı veya route'u atlama.",
      "Türkçe, doğal, anlaşılır, öğretici ve profesyonel bir dil kullan. Reklam dili değil, gerçek kullanım eğitimi üret.",
      "Sadece istenen JSON'u döndür; Markdown kod bloğu veya açıklama ekleme.",
    ].join(" "),
    task: "Sunum ERP modül eğitimi için giriş, her route'a bir eğitim bölümü ve kapanış içeren bir seslendirme senaryosu üret.",
    outputSchema: {
      intro: {
        headline: "Kısa, güçlü başlık",
        highlightWord: "headline içinde geçen tek kelime",
        subheadline: "Modülün kapsamını açıklayan tek cümle",
        painPoints: ["en fazla 4 somut problem"],
        narration: "Yaklaşık 70-100 kelimelik giriş seslendirmesi",
      },
      routes: [{
        route: "Girdi listesinde bulunan route tam olarak",
        title: "Eğitim bölümü başlığı",
        subtitle: "Kısa açıklama",
        badge: "Kısa kategori etiketi",
        narration: "Yaklaşık 130-220 kelimelik; sayfa, tüm yakalanmış sekmeler/modallar/formlar ve kaynakla doğrulanabilen iş akışlarını adım adım açıklayan seslendirme",
      }],
      outro: {
        headline: "Kapanış başlığı",
        subheadline: "Özetleyen kısa cümle",
        ctaText: "Sunum ERP'yi keşfedin",
        narration: "Yaklaşık 35-55 kelimelik kapanış seslendirmesi",
      },
    },
    rules: [
      "routes dizisi başarılı şekilde yakalanmış her route için tam bir kayıt içermeli.",
      "Route path değerlerini değiştirme, birleştirme veya atlama.",
      "Sayfa üzerinde görünen alanları, sekmeleri, tablo sütunlarını, modal başlıklarını ve yakalanan görünüm etiketlerini anlat.",
      "Ekranda görünmeyen, yalnızca kaynak dosyası isminden tahmin edilen iş akışını kesin özellik gibi sunma.",
      "Bir modal veya sekmenin işlevi görünür metinde belirsizse bunun arayüzdeki yerini tarif et; davranışı uydurma.",
      "Genel tanıtım cümlelerini her bölümde tekrarlama; kullanıcının ekranda ne gördüğünü ve nasıl anlamlandıracağını öğret.",
      "Sayıların tümünü demo örnek olarak nitele; demo verisinden işletme başarısı çıkarımı yapma.",
      "Narration cümleleri seslendirmeye uygun, noktalama ve Türkçe karakterleri doğru olmalı.",
    ],
    episode: discovery.episode,
    productClaims: claims,
    demoEvidence: {
      baseUrl: capture.baseUrl,
      viewport: capture.viewport,
      authenticatedDemo: capture.authenticatedDemo,
      readOnly: capture.readOnly,
      successfulRouteCount: capture.successfulRouteCount,
      failedRoutes: capture.warnings,
      routes,
    },
    quota: {
      remainingElevenLabsCharacters: usage.remainingCharacters,
      instruction: "Tüm narration metinleri toplamı kalan karakter kotasını aşmamalı. Gereksiz uzunluk üretme ancak içerik kapsamını koru.",
    },
  };
}

async function main() {
  const capture = await readJson(CAPTURE_FILE);
  const discovery = await readJson(DISCOVERY_FILE);
  const claims = await loadProductClaims();
  if (!capture.captures?.length || !capture.successfulRouteCount) {
    throw new Error("No successful UI captures are available; narration generation was stopped.");
  }
  if (capture.episode.moduleId !== discovery.episode.moduleId) {
    throw new Error("Discovery and capture files refer to different training modules.");
  }

  const usage = await getElevenLabsUsage();
  if (usage.remainingCharacters < 450) {
    throw new Error("ElevenLabs remaining character quota is too low for even a short training episode. No audio was generated.");
  }

  const prompt = buildPrompt(discovery, capture, claims, usage);
  const modelResult = await generateGroundedJson(JSON.stringify(prompt), {
    googleSearch: false,
    temperature: 0.25,
    maxOutputTokens: 12000,
    system: "Return one valid JSON object only. Follow the provided output schema exactly. Be conservative: never invent product features or workflow behaviour.",
  });
  const script = parseJsonFromModel(modelResult.text);
  const successfulRoutes = capture.pages.filter((page) => page.success);
  const expectedRoutes = successfulRoutes.map((page) => page.route);
  if (!script.routes || !Array.isArray(script.routes)) {
    throw new Error("Gemini did not return a routes array.");
  }
  const returnedRoutes = script.routes.map((item) => item.route);
  const missingRoutes = expectedRoutes.filter((route) => !returnedRoutes.includes(route));
  const extraRoutes = returnedRoutes.filter((route) => !expectedRoutes.includes(route));
  if (missingRoutes.length || extraRoutes.length) {
    throw new Error("Narration route coverage mismatch. Missing: " + missingRoutes.join(", ") + "; unexpected: " + extraRoutes.join(", "));
  }
  if (new Set(returnedRoutes).size !== returnedRoutes.length) {
    throw new Error("Gemini returned duplicate route narration entries.");
  }

  const intro = script.intro || {};
  const outro = script.outro || {};
  const introNarration = mustString(intro.narration, "intro.narration", 5000);
  const outroNarration = mustString(outro.narration, "outro.narration", 3000);
  const allNarrations = [introNarration, ...script.routes.map((item) => mustString(item.narration, "routes[].narration", 6000)), outroNarration];
  const quota = await preflightCharacters(allNarrations);
  const voice = await resolveVoiceProfile();

  const moduleId = discovery.episode.moduleId;
  const episodeFolder = path.join(AUDIO_PUBLIC_DIR, moduleId);
  await ensureDir(episodeFolder);
  const narrationRows = [];
  const audioDurations = [];
  const scenes = [];
  const introHeadline = mustString(intro.headline, "intro.headline", 100);
  const highlightWord = normalize(intro.highlightWord);
  const safeHighlight = highlightWord && introHeadline.toLocaleLowerCase("tr-TR").includes(highlightWord.toLocaleLowerCase("tr-TR"))
    ? highlightWord
    : undefined;
  const introSceneId = "intro-" + safeSlug(moduleId);
  const introAudio = "audio/training/" + moduleId + "/" + introSceneId + ".mp3";
  const introAudioPath = path.join(episodeFolder, introSceneId + ".mp3");
  const introResult = await synthesizeSpeech(introNarration, introAudioPath, voice);
  const introDuration = await durationSeconds(introAudioPath);
  narrationRows.push({ id: introSceneId, text: introNarration, audio: introAudio, durationSeconds: introDuration });
  audioDurations.push(introDuration);
  scenes.push({
    id: introSceneId,
    type: "HookProblemScene",
    durationFrames: Math.max(150, Math.ceil((introDuration + 2.1) * FPS)),
    transition: "blurSlide",
    sfx: "whoosh",
    voiceoverFile: introAudio,
    badge: "SUNUM ERP · " + discovery.episode.sidebarTitle.toLocaleUpperCase("tr-TR"),
    headline: introHeadline,
    ...(safeHighlight ? { highlightWord: safeHighlight } : {}),
    subheadline: mustString(intro.subheadline, "intro.subheadline", 240),
    painPoints: (() => {
      const points = Array.isArray(intro.painPoints)
        ? intro.painPoints.map((item) => normalize(item)).filter(Boolean).slice(0, 4)
        : [];
      return points.length ? points : ["Dağınık ekranlar ve takip edilmesi zor iş akışları"];
    })(),
  });
  console.log("Voiceover: intro (" + introResult.characters + " characters).");

  for (let routeIndex = 0; routeIndex < successfulRoutes.length; routeIndex++) {
    const page = successfulRoutes[routeIndex];
    const generated = script.routes.find((item) => item.route === page.route);
    const narration = mustString(generated.narration, page.route + ".narration", 6000);
    const sceneId = "route-" + String(routeIndex + 1).padStart(2, "0") + "-" + safeSlug(page.route);
    const relativeAudio = "audio/training/" + moduleId + "/" + sceneId + ".mp3";
    const absoluteAudio = path.join(episodeFolder, sceneId + ".mp3");
    const synthesized = await synthesizeSpeech(narration, absoluteAudio, voice);
    const audioDuration = await durationSeconds(absoluteAudio);
    narrationRows.push({ id: sceneId, route: page.route, text: narration, audio: relativeAudio, durationSeconds: audioDuration });
    audioDurations.push(audioDuration);

    const capturedSteps = page.captures.map((item) => ({
      screenshot: item.screenshot,
      label: item.label,
      detail: item.detail || item.label,
      focus: { x: 0.5, y: 0.5, scale: 1.03 },
      weight: item.kind === "overview" ? 2 : item.kind === "scroll" ? 1.35 : 1,
    }));
    if (!capturedSteps.length) throw new Error("No screenshots exist for route " + page.route);

    scenes.push({
      id: sceneId,
      type: "BrowserShowcaseScene",
      durationFrames: Math.max(180, Math.ceil((audioDuration + 2.1) * FPS)),
      transition: "crossZoom",
      sfx: "none",
      voiceoverFile: relativeAudio,
      badge: mustString(generated.badge || discovery.episode.sidebarTitle, "route.badge", 48),
      title: mustString(generated.title || page.sidebarName, "route.title", 100),
      subtitle: mustString(generated.subtitle || page.sidebarName, "route.subtitle", 220),
      screenshot: capturedSteps[0].screenshot,
      url: new URL(page.route, capture.baseUrl).toString(),
      highlights: unique((page.facts?.tabs || []).concat(page.sourceEvidence?.modalTitles || [])).slice(0, 4),
      steps: capturedSteps,
    });
    console.log("Voiceover: " + page.route + " (" + synthesized.characters + " characters, " + capturedSteps.length + " UI states).");
  }

  const outroSceneId = "outro-" + safeSlug(moduleId);
  const outroAudio = "audio/training/" + moduleId + "/" + outroSceneId + ".mp3";
  const outroAudioPath = path.join(episodeFolder, outroSceneId + ".mp3");
  const outroResult = await synthesizeSpeech(outroNarration, outroAudioPath, voice);
  const outroDuration = await durationSeconds(outroAudioPath);
  narrationRows.push({ id: outroSceneId, text: outroNarration, audio: outroAudio, durationSeconds: outroDuration });
  audioDurations.push(outroDuration);
  scenes.push({
    id: outroSceneId,
    type: "BrandOutroScene",
    durationFrames: Math.max(120, Math.ceil((outroDuration + 2.1) * FPS)),
    transition: "zoomBlur",
    sfx: "chime",
    voiceoverFile: outroAudio,
    headline: mustString(outro.headline, "outro.headline", 100),
    subheadline: mustString(outro.subheadline, "outro.subheadline", 220),
    ctaText: mustString(outro.ctaText || "Sunum ERP'yi keşfedin", "outro.ctaText", 100),
    websiteUrl: "https://sunumerp.vercel.app",
  });
  console.log("Voiceover: outro (" + outroResult.characters + " characters).");

  const project = {
    meta: {
      title: "Sunum ERP — " + discovery.episode.sidebarTitle + " Modülü Tam Eğitim",
      fps: FPS,
      voiceoverFile: "",
      musicFile: MUSIC_FILE,
      musicVolume: 0.045,
      backdrop: "light",
      accentColor: "#1267E6",
      transitionDurationFrames: 15,
      logoFile: LOGO_FILE,
    },
    scenes,
  };

  // Basic schema checks mirror VideoProjectSchema before Remotion validates the same project at render time.
  if (!project.scenes.length) throw new Error("Generated course has no scenes.");
  for (const scene of project.scenes) {
    if (!scene.id || scene.durationFrames < 30 || !scene.voiceoverFile) {
      throw new Error("Generated scene failed validation: " + scene.id);
    }
    if (scene.type === "BrowserShowcaseScene" && !scene.steps?.length) {
      throw new Error("Browser showcase has no captured steps: " + scene.id);
    }
  }

  // Save narration metadata on a parallel structure for subtitles; keep Remotion props schema-pure.
  const totalAudioCharacters = allNarrations.reduce((sum, text) => sum + text.length, 0);
  const sceneFrames = project.scenes.map((scene, index) => ({
    ...scene,
    __narration: narrationRows[index]?.text || "",
  }));
  const srt = makeSrt({ ...project, scenes: sceneFrames }, audioDurations);
  await ensureDir(TRAINING_DIR);
  await writeJson(path.join(TRAINING_DIR, "remotion-props.json"), { project });
  await writeJson(path.join(TRAINING_DIR, "narration.json"), {
    product: "Sunum ERP",
    moduleId,
    voiceProfile: voice,
    model: modelResult.model,
    groundedSources: modelResult.sources,
    quotaPreflight: quota,
    totalAudioCharacters,
    narration: narrationRows,
    incompleteRoutes: capture.warnings,
  });
  await fs.writeFile(path.join(TRAINING_DIR, "subtitles.srt"), srt, "utf8");
  await fs.writeFile(
    path.join(TRAINING_DIR, "training-script.md"),
    "# Sunum ERP — " + discovery.episode.sidebarTitle + " Eğitim Senaryosu\n\n" +
      "Hedef tarih: " + discovery.episode.targetSunday + "\n\n" +
      narrationRows.map((row, index) =>
        "## " + (index === 0 ? "Giriş" : index === narrationRows.length - 1 ? "Kapanış" : row.route) +
        "\n\n" + row.text + "\n"
      ).join("\n"),
    "utf8"
  );
  await writeJson(path.join(TRAINING_DIR, "module-manifest.json"), {
    product: "Sunum ERP",
    contentType: "long-training-video",
    moduleId,
    title: "Sunum ERP — " + discovery.episode.sidebarTitle + " Modülü Tam Eğitim",
    targetSunday: discovery.episode.targetSunday,
    generatedAt: new Date().toISOString(),
    routeCount: successfulRoutes.length,
    expectedRouteCount: capture.routeCount,
    failedRouteCount: capture.failedRouteCount,
    coverageComplete: Boolean(capture.coverageComplete),
    inaccessibleRoutes: capture.inaccessibleRoutes || [],
    sourceRoutesMissing: capture.sourceRoutesMissing || [],
    screenshotCount: capture.captureCount,
    sceneCount: scenes.length,
    narrationCharacters: totalAudioCharacters,
    narrationDurationSeconds: audioDurations.reduce((sum, value) => sum + value, 0),
    subtitles: "subtitles.srt",
    sourceRepository: "https://github.com/rezervix/sunumerp",
    liveDemo: capture.baseUrl,
    publishing: "MANUAL_ONLY",
  });
  console.log("Generated Remotion project: " + scenes.length + " scenes, " + capture.captureCount + " screenshots.");
}

function unique(values) {
  return [...new Set((values || []).filter(Boolean))];
}

main().catch((error) => {
  console.error("Training narration generation failed:", error.stack || error.message);
  process.exitCode = 1;
});
