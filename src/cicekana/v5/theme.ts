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
 * Unified dark-theme palette built directly from:
 * 1) Official Çiçekana ERP logo (#07254A navy, #177DF9 azure, #FEFEFE plate)
 * 2) Real Çiçekana ERP dark UI screenshots (#080D0B canvas, #10B981 emerald accents)
 */
export const BRAND_V5 = {
  // Official logo palette
  navy: "#07254A",
  navyDeep: "#030D1B",
  azure: "#177DF9",
  azureBright: "#268EF6",
  cyan: "#38BDF8",
  studioWhite: "#FEFEFE",

  // Real ERP dark surface & accent palette
  canvas: "#060A09",
  canvasElevated: "#0C1412",
  panelBg: "#0A110F",
  panelBorder: "rgba(255, 255, 255, 0.12)",
  panelBorderEmerald: "rgba(16, 185, 129, 0.32)",
  emerald: "#10B981",
  emeraldBright: "#22D399",
  emeraldGlow: "rgba(16, 185, 129, 0.25)",
  alertRed: "#EF4444",
  alertRedSoft: "rgba(239, 68, 68, 0.18)",
  amber: "#F59E0B",
  amberSoft: "rgba(245, 158, 11, 0.18)",

  // Text colors on dark stage
  textPrimary: "#F8FAFC",
  textSecondary: "#CBD5E1",
  textMuted: "#94A3B8",
} as const;

export const VIDEO_V5 = {
  fps: 30,
  width: 1080,
  height: 1920,
  // 9:16 mobile safe layout metrics
  safeTop: 156,
  safeSide: 46,
  safeBottom: 240,
  viewportW: 988, // 1080 - 46*2
  viewportH: 730, // Large commanding ERP display stage
} as const;

export const SCREENS_V5 = {
  stok: "assets/screenshots/Stok Kartları & Envanter Yönetimi.png",
  omnichannel: "assets/screenshots/Omnichannel Sipariş, Lojistik & E-Dönüşüm.png",
  wms: "assets/screenshots/Depo Yönetim Sistemi (WMS).png",
  satinAlma: "assets/screenshots/Akıllı Satın Alma & Tedarik Yönetimi.png",
} as const;

export const SRC_W = 1366;
export const SRC_H = 768;

export interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

/**
 * Clean source crops verified against the 1366x768 ERP screenshots:
 * strips the top demo warning banner and avoids the floating Daron AMA AI pill.
 */
export const SCREEN_CLIPS_V5 = {
  stok: { x: 64, y: 98, w: 1278, h: 662 } satisfies CropRect,
  omnichannelClean: { x: 76, y: 98, w: 1272, h: 598 } satisfies CropRect,
  omnichannelOrder: { x: 78, y: 482, w: 1084, h: 278 } satisfies CropRect,
  wms: { x: 76, y: 98, w: 1272, h: 598 } satisfies CropRect,
  satinAlma: { x: 76, y: 98, w: 1272, h: 610 } satisfies CropRect,
} as const;

export const OFFICIAL_LOGO_V5 = {
  src: "assets/logo/cicekana-erp-logo.png",
  width: 1536,
  height: 1024,
  crop: { x: 164, y: 298, w: 1228, h: 442 } satisfies CropRect,
} as const;

export const AUDIO_V5 = {
  voiceover: "audio/cicekana-erp-v5/voiceover.wav.mp3",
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

export const DISCLAIMER_V5 =
  "Görüntüler Çiçekana ERP canlı demo ortamından alınmıştır; veriler örnektir.";

/**
 * Truthful V5 screen copy:
 * - Only verified metrics from the real screenshots are surfaced.
 * - Uses cautious Scene 3 headline because live multi-marketplace automatic sync
 *   cannot be verified solely from static screenshots.
 */
export const COPY_V5 = {
  scene1: {
    badge: "KÖR NOKTA VE STOK RİSKİ",
    headline: "Stoklarınızı tahmin mi\nediyorsunuz?",
    sub: "Gerçek stok görünmezse, tükenen ürün ilk olarak siparişte fark edilir.",
  },
  scene2: {
    badge: "STOK KARTLARI & ENVANTER",
    headline: "4 Depo. Canlı Bakiye.\nSıfır Sürpriz.",
    sub: "FIFO maliyet katmanları ve yaklaşan SKT riskleri tek ekranda.",
  },
  scene3: {
    badge: "OMNICHANNEL SİPARİŞ & LOJİSTİK",
    headline: "Siparişlerinizi Tek\nMerkezden Yönetin.",
    sub: "Sipariş karşılama ve stok bakiyeleri aynı ERP yapısında buluşur.",
  },
  scene4a: {
    badge: "DEPO YÖNETİM SİSTEMİ (WMS)",
    headline: "Mal Kabulden Sevkiyata\n5 Net Adım.",
    steps: [
      "1. Mal Kabul",
      "2. Kalite Kontrol",
      "3. Rafa Yerleştirme",
      "4. Sipariş Toplama",
      "5. Paket & Sevkiyat",
    ],
  },
  scene4b: {
    badge: "AKILLI SATIN ALMA (ROP)",
    headline: "Stok Bitmeden Uyaran\nAkıllı Tedarik.",
    sub: "Dinamik ROP motoru güvenli sipariş miktarını hesaplar, onay sizde kalır.",
  },
  scene5: {
    brandLabel: "ÇİÇEKANA ERP",
    headline: "İşletmenizin Tamamını\nGörün.",
    cta: "İşletmenize Özel Canlı Demo Talep Edin.",
    closingTag: "Daha fazlasını hak edenler için.",
  },
} as const;

