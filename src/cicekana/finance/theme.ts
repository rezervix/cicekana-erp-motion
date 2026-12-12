import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

// Crisp Turkish-capable typography (latin + latin-ext)
export const FONT_DISPLAY = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

export const FONT_UI = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

/**
 * Corporate Dark Navy / Petrol Blue + Turquoise / Cyan palette
 * paired cleanly with the real Finans.png UI & official Çiçekana ERP brand identity.
 */
export const BRAND_FINANCE = {
  // Deep Navy & Petrol Blue surfaces
  canvas: "#040B14",
  canvasMid: "#061423",
  canvasElevated: "#0A1D2E",
  surfaceCard: "#081726",
  stageSurface: "#050E1A",
  borderHairline: "rgba(255, 255, 255, 0.11)",

  // Primary Turquoise / Cyan accents & glows
  turquoise: "#06B6D4",
  turquoiseVivid: "#00C2D1",
  turquoiseBright: "#22D3EE",
  turquoiseDeep: "#083344",
  turquoiseGlow: "rgba(6, 182, 212, 0.25)",
  turquoiseTint: "rgba(6, 182, 212, 0.14)",
  turquoiseBorder: "rgba(6, 182, 212, 0.50)",

  // CTA gradient stops
  ctaStart: "#0891B2",
  ctaEnd: "#14B8A6",

  // Supporting accents
  coral: "#FB7185",
  coralSoft: "rgba(251, 113, 133, 0.16)",
  azure: "#38BDF8",
  azureBrand: "#177DF9",
  amber: "#FBBF24",
  navyBrand: "#07254A",
  studioWhite: "#FEFEFE",

  // Typography
  textPrimary: "#F8FAFC",
  textSecondary: "#CBD5E1",
  textMuted: "#94A3B8",
} as const;

export const VIDEO_FINANCE = {
  fps: 30,
  width: 1080,
  height: 1920,
  safeTop: 168,
  safeSide: 44,
  safeBottom: 230,
  stageW: 992, // 1080 - 44 * 2
} as const;

export const FINANS_SCREEN = {
  src: "assets/screenshots/Finans.png",
  width: 1366,
  height: 768,
} as const;

export interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Exact pixel-verified regions on public/assets/screenshots/Finans.png (1366x768).
 */
export const FINANS_RECTS = {
  // Clean full ERP interface (omits only the top demo banner strip y=0..45)
  fullErp: { x: 0, y: 46, w: 1366, h: 710 } satisfies CropRect,
  // Main workspace excluding left sidebar & top utility bar
  workspaceMain: { x: 256, y: 108, w: 1102, h: 642 } satisfies CropRect,
  // Header + period controls + all 5 KPI cards
  headerAndKpis: { x: 266, y: 112, w: 1086, h: 218 } satisfies CropRect,
  // Kurumsal Finans title & subtitle
  headerTitle: { x: 280, y: 116, w: 442, h: 60 } satisfies CropRect,
  // Top-right filter & action controls
  buAyFilter: { x: 1080, y: 120, w: 116, h: 52 } satisfies CropRect,
  yeniIslemBtn: { x: 1196, y: 118, w: 148, h: 56 } satisfies CropRect,

  // 5 Financial Summary Cards (exact coordinates)
  kpiGelir: { x: 280, y: 210, w: 216, h: 78 } satisfies CropRect,
  kpiGider: { x: 498, y: 210, w: 202, h: 78 } satisfies CropRect,
  kpiNetDurum: { x: 712, y: 210, w: 206, h: 102 } satisfies CropRect,
  kpiBorc: { x: 930, y: 210, w: 142, h: 78 } satisfies CropRect,
  kpiTahsilat: { x: 1144, y: 210, w: 164, h: 78 } satisfies CropRect,

  // Lower Chart Cards
  nakitAkisiCard: { x: 282, y: 340, w: 526, h: 406 } satisfies CropRect,
  gelirDot: { x: 536, y: 448, w: 44, h: 44 } satisfies CropRect,
  giderDot: { x: 536, y: 580, w: 44, h: 44 } satisfies CropRect,
  nakitLegend: { x: 652, y: 366, w: 140, h: 34 } satisfies CropRect,

  // Right Chart Card clipped cleanly at y=700 to include legend while excluding floating AI widget
  harcamaCard: { x: 820, y: 340, w: 524, h: 360 } satisfies CropRect,
  enSikGiderBadge: { x: 1144, y: 362, w: 188, h: 66 } satisfies CropRect,
  donutRing: { x: 974, y: 454, w: 216, h: 208 } satisfies CropRect,
  donutLegend: { x: 928, y: 668, w: 300, h: 30 } satisfies CropRect,

  // Left ERP Sidebar Navigation
  sidebarFull: { x: 8, y: 48, w: 232, h: 620 } satisfies CropRect,
  sidebarModules: { x: 12, y: 196, w: 224, h: 416 } satisfies CropRect,
  sidebarBranch: { x: 10, y: 104, w: 220, h: 38 } satisfies CropRect,
  sidebarFinansActive: { x: 14, y: 394, w: 214, h: 100 } satisfies CropRect,
} as const;

export const OFFICIAL_LOGO_FINANCE = {
  src: "assets/logo/cicekana-erp-logo.png",
  width: 1536,
  height: 1024,
  crop: { x: 164, y: 298, w: 1228, h: 442 } satisfies CropRect,
} as const;

export const AUDIO_FINANCE = {
  voiceover: "audio/cicekana-erp-v5/finans.mp3",
  music: "assets/audio/v4/music/bg_tech_full.mp3",
  sfx: {
    whoosh: "assets/audio/v4/sfx/whoosh.wav",
    whip: "assets/audio/v4/sfx/whip.wav",
    switch: "assets/audio/v4/sfx/switch.wav",
    click: "assets/audio/v4/sfx/mouse-click.wav",
    ding: "assets/audio/v4/sfx/ding.wav",
    shutter: "assets/audio/v4/sfx/shutter-modern.wav",
  },
} as const;

export const DISCLAIMER_FINANCE =
  "Görüntüler Çiçekana ERP canlı demo ortamından alınmıştır; ekrandaki finansal veriler örnektir.";

/**
 * Truthful, verification-compliant Turkish screen copy aligned to Finans.png.
 * Deliberately avoids reinforcing unverified "anlık / gerçek zamanlı" claims.
 */
export const COPY_FINANCE = {
  scene1: {
    badge: "KURUMSAL FİNANS",
    headline: "Kasadaki Gerçek Net\nDurumunuzu Biliyor Musunuz?",
    highlightWords: ["Net", "Durumunuzu"],
    sub: "Tahmin Değil, Finansal Görünürlük.",
  },
  scene2: {
    badge: "FİNANSAL ÖZET PANELİ",
    headline: "Gelir, Gider, Borç ve\nTahsilat. Tek Bakışta.",
    highlightWords: ["Tek", "Bakışta."],
    pillars: [
      { key: "kasa", label: "Net Kasa Pozisyonu", value: "+₺770.000", color: BRAND_FINANCE.turquoiseBright },
      { key: "borc", label: "Borç ve Yükümlülük Görünümü", value: "₺0", color: BRAND_FINANCE.textPrimary },
      { key: "tahsilat", label: "Beklenen Tahsilat", value: "₺0", color: BRAND_FINANCE.azure },
    ],
  },
  scene3: {
    badge: "NAKİT AKIŞI VE GİDER ANALİZİ",
    headline: "Nakit Akışınızı İzleyin.\nMaliyet Merkezlerini Yönetin.",
    highlightWords: ["Nakit", "Maliyet"],
    sub: "Kira, Yazılım ve Pazarlama Giderlerinizin Dağılımını Görün.",
  },
  scene4: {
    badge: "MERKEZİ ERP YAPISI",
    headline: "Bilanço, Gelir-Gider ve\nKasa Yönetimi Tek Çatıda.",
    highlightWords: ["Tek", "Çatıda."],
    sub: "Finans modülü; satış, stok, üretim ve İK ile aynı ERP yapısında.",
  },
  scene5: {
    brandLabel: "ÇİÇEKANA ERP",
    headline: "İşletmenizin Finansını\nTek Merkezden Yönetin.",
    highlightWords: ["Tek", "Merkezden"],
    cta: "İşletmenize Özel Canlı Demo Talep Edin.",
  },
} as const;

