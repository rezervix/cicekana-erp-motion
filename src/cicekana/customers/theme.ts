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
 * Exact Çiçekana ERP Müşteriler Brand Identity Palette
 * Strictly Navy / Petrol Blue + Cyan / Turquoise accents.
 * Zero emerald/forest-green background bias.
 */
export const BRAND_CUSTOMERS = {
  // Backgrounds
  canvas: "#040B14",
  canvasElevated: "#0A1D2E",
  surfaceCard: "#071625",
  stageSurface: "#050E1A",
  borderHairline: "rgba(255, 255, 255, 0.11)",

  // Primary & Secondary Cyan / Turquoise Accents
  cyan: "#06B6D4",
  cyanVivid: "#00C2D1",
  cyanBright: "#38D9F5",
  turquoiseStart: "#0891B2",
  turquoiseEnd: "#14B8A6",

  // Glows & Card Frames
  glow: "rgba(6, 182, 212, 0.25)",
  tint: "rgba(6, 182, 212, 0.14)",
  cardBorder: "rgba(6, 182, 212, 0.45)",

  // Typography
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  textSoft: "#CBD5E1",

  // Semantic accents for hook tension / warning cues
  amber: "#F59E0B",
  amberSoft: "rgba(245, 158, 11, 0.15)",
  coral: "#FB7185",
  coralSoft: "rgba(251, 113, 133, 0.15)",
  studioWhite: "#FEFEFE",
} as const;

export const VIDEO_CUSTOMERS = {
  fps: 30,
  width: 1080,
  height: 1920,
  safeTop: 152,
  safeSide: 44,
  safeBottom: 210,
  stageW: 992, // 1080 - 44 * 2
} as const;

export interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type CustomerScreenKey = "genel" | "iliskili";

export const CUSTOMER_SCREENS = {
  genel: {
    src: "assets/screenshots/müşterilergenel.png",
    width: 1366,
    height: 768,
  },
  iliskili: {
    src: "assets/screenshots/müşterileriliskilikisiler.png",
    width: 1366,
    height: 768,
  },
} as const;

/**
 * Pixel-verified regions on 1366x768 real screenshots
 * (excludes top demo banner y=0..43, top global search bar y=44..102, and AI pill where unneeded).
 */
export const CUSTOMER_RECTS = {
  // Clean workspace bounds
  workspaceFull: { x: 90, y: 104, w: 1264, h: 652 } satisfies CropRect,
  workspaceCleanBottom: { x: 90, y: 104, w: 1264, h: 600 } satisfies CropRect,
  headerAndKpis: { x: 96, y: 112, w: 1252, h: 174 } satisfies CropRect,
  moduleHeader: { x: 98, y: 116, w: 380, h: 74 } satisfies CropRect,
  topActionsGroup: { x: 786, y: 120, w: 556, h: 58 } satisfies CropRect,

  // Top action buttons
  btnIceAktar: { x: 792, y: 124, w: 126, h: 48 } satisfies CropRect,
  btnAdaylaraAktar: { x: 922, y: 124, w: 168, h: 48 } satisfies CropRect,
  btnKaraListe: { x: 1094, y: 124, w: 136, h: 48 } satisfies CropRect,
  btnYeni: { x: 1234, y: 124, w: 104, h: 48 } satisfies CropRect,

  // 4 KPI Cards
  kpiAktif: { x: 98, y: 200, w: 200, h: 78 } satisfies CropRect,
  kpiSicak: { x: 410, y: 200, w: 196, h: 78 } satisfies CropRect,
  kpiKaraListe: { x: 730, y: 200, w: 184, h: 78 } satisfies CropRect,
  kpiToplam: { x: 1046, y: 200, w: 196, h: 78 } satisfies CropRect,

  // Left B2B Customer Portfolio Panel
  leftPortfolioPanel: { x: 98, y: 302, w: 348, h: 452 } satisfies CropRect,
  portfolioSearch: { x: 118, y: 320, w: 312, h: 48 } satisfies CropRect,
  sicakBadgeRow1: { x: 372, y: 396, w: 54, h: 28 } satisfies CropRect,
  sicakBadgeRow2: { x: 372, y: 482, w: 54, h: 28 } satisfies CropRect,
  sicakBadgeRow3: { x: 372, y: 568, w: 54, h: 28 } satisfies CropRect,
  sicakBadgeRow4: { x: 372, y: 652, w: 54, h: 28 } satisfies CropRect,

  // Right Customer Detail Card
  rightDetailPanel: { x: 462, y: 302, w: 882, h: 432 } satisfies CropRect,
  detailProfileHeader: { x: 482, y: 320, w: 838, h: 78 } satisfies CropRect,

  // 7-Tab Bar on Genel Bilgiler screenshot (tabs 1..6 visible)
  tab1Genel: { x: 484, y: 430, w: 156, h: 44 } satisfies CropRect,
  tab2Notlar: { x: 644, y: 430, w: 158, h: 44 } satisfies CropRect,
  tab3Sohbet: { x: 810, y: 430, w: 96, h: 44 } satisfies CropRect,
  tab4Satis: { x: 916, y: 430, w: 168, h: 44 } satisfies CropRect,
  tab5Belgeler: { x: 1098, y: 430, w: 102, h: 44 } satisfies CropRect,
  tab6Gorevler: { x: 1216, y: 430, w: 106, h: 44 } satisfies CropRect,

  // 7th Tab active on İlişkili Kişiler screenshot
  tab7Iliskili: { x: 1164, y: 430, w: 154, h: 44 } satisfies CropRect,

  // İletişim Bilgileri Card (Genel Bilgiler)
  iletisimCard: { x: 484, y: 512, w: 548, h: 214 } satisfies CropRect,
  iletisimTelefonField: { x: 506, y: 586, w: 152, h: 48 } satisfies CropRect,
  iletisimEpostaField: { x: 758, y: 586, w: 204, h: 48 } satisfies CropRect,
  iletisimAdresField: { x: 506, y: 644, w: 454, h: 50 } satisfies CropRect,

  // Müşteri Skoru Card (Genel Bilgiler)
  skorCard: { x: 1048, y: 512, w: 270, h: 214 } satisfies CropRect,
  skorSicaklikRow: { x: 1072, y: 584, w: 226, h: 28 } satisfies CropRect,
  skorAlimIhtimali: { x: 1072, y: 616, w: 226, h: 46 } satisfies CropRect,
  skorYuzde98: { x: 1244, y: 616, w: 54, h: 28 } satisfies CropRect,
  skorSegment: { x: 1072, y: 678, w: 150, h: 26 } satisfies CropRect,

  // İlişkili Kişiler Contact Grid (excluding bottom-right Daron AI pill)
  relatedGrid: { x: 480, y: 492, w: 842, h: 212 } satisfies CropRect,
  relatedCard1: { x: 484, y: 496, w: 412, h: 96 } satisfies CropRect,
  relatedCard2: { x: 904, y: 496, w: 414, h: 96 } satisfies CropRect,
  relatedCard3: { x: 484, y: 600, w: 412, h: 96 } satisfies CropRect,
  relatedCard4: { x: 904, y: 600, w: 414, h: 96 } satisfies CropRect,
} as const;

export interface PrivacyMaskRect extends CropRect {
  kind: "name" | "company" | "phone" | "email" | "address";
}

/**
 * Shared Left Portfolio & Detail Header PII masks present in both screenshots.
 */
const SHARED_PII_MASKS: readonly PrivacyMaskRect[] = [
  // Left B2B portfolio rows (keeps building icon at x=125..144 visible)
  { x: 117, y: 398, w: 112, h: 23, kind: "name" },
  { x: 147, y: 430, w: 138, h: 22, kind: "company" },
  { x: 117, y: 484, w: 116, h: 23, kind: "name" },
  { x: 147, y: 517, w: 146, h: 22, kind: "company" },
  { x: 117, y: 570, w: 122, h: 23, kind: "name" },
  { x: 147, y: 602, w: 204, h: 22, kind: "company" },
  { x: 117, y: 656, w: 102, h: 23, kind: "name" },
  { x: 147, y: 689, w: 214, h: 22, kind: "company" },
  { x: 117, y: 742, w: 114, h: 22, kind: "name" },

  // Right customer detail header (keeps building & mail icons visible)
  { x: 556, y: 332, w: 160, h: 31, kind: "name" },
  { x: 580, y: 370, w: 137, h: 24, kind: "company" },
  { x: 734, y: 371, w: 184, h: 23, kind: "email" },
];

export const PRIVACY_MASKS: Record<CustomerScreenKey, readonly PrivacyMaskRect[]> = {
  genel: [
    ...SHARED_PII_MASKS,
    // İletişim Bilgileri values (labels TELEFON / E-POSTA / ADRES stay crystal clear)
    { x: 508, y: 611, w: 132, h: 22, kind: "phone" },
    { x: 762, y: 611, w: 192, h: 22, kind: "email" },
    { x: 508, y: 666, w: 438, h: 24, kind: "address" },
  ],
  iliskili: [
    ...SHARED_PII_MASKS,
    // Related People Grid Cards (keeps "İletişim Kişisi" role label & avatar badges visible)
    { x: 558, y: 523, w: 108, h: 21, kind: "name" },
    { x: 558, y: 564, w: 108, h: 19, kind: "phone" },

    { x: 976, y: 523, w: 118, h: 21, kind: "name" },
    { x: 976, y: 564, w: 108, h: 19, kind: "phone" },

    { x: 558, y: 630, w: 120, h: 21, kind: "name" },
    { x: 558, y: 671, w: 108, h: 19, kind: "phone" },

    { x: 976, y: 630, w: 104, h: 21, kind: "name" },
    { x: 976, y: 671, w: 108, h: 19, kind: "phone" },

    { x: 558, y: 737, w: 110, h: 23, kind: "name" },
    { x: 976, y: 735, w: 114, h: 24, kind: "name" },
  ],
};

export const OFFICIAL_LOGO_CUSTOMERS = {
  src: "assets/logo/cicekana-erp-logo.png",
  width: 1536,
  height: 1024,
  crop: { x: 164, y: 298, w: 1228, h: 442 } satisfies CropRect,
} as const;

export const AUDIO_CUSTOMERS = {
  voiceover: "audio/cicekana-erp-v5/müşteriler.mp3",
  music: "assets/audio/v4/music/bg_tech_full.mp3",
  sfx: {
    intro: "assets/audio/sfx/whoosh.mp3",
    whoosh: "assets/audio/v4/sfx/whoosh.wav",
    whip: "assets/audio/v4/sfx/whip.wav",
    pulse: "assets/audio/sfx/ping.mp3",
    pop: "assets/audio/sfx/pop.mp3",
    click: "assets/audio/v4/sfx/mouse-click.wav",
    tabClick: "assets/audio/sfx/click.mp3",
    switch: "assets/audio/v4/sfx/switch.wav",
    chime: "assets/audio/sfx/chime.mp3",
    shutter: "assets/audio/v4/sfx/shutter-modern.wav",
    resolve: "assets/audio/v4/sfx/ding.wav",
  },
} as const;

export const DISCLAIMER_CUSTOMERS =
  "Görüntüler Çiçekana ERP canlı demo ortamından alınmıştır; demo verileri örnektir ve kişisel veriler maskelenmiştir.";

/**
 * Truthful, verification-compliant Turkish screen copy aligned strictly to the
 * two real Müşteriler screenshots and customers voiceover.
 */
export const COPY_CUSTOMERS = {
  scene1: {
    badge: "360° MÜŞTERİ HAFIZASI",
    headline: "Müşteri Bilgileriniz\nHâlâ Dağınık mı?",
    highlightWords: ["Hâlâ", "Dağınık", "mı?"],
    sub: "Tüm Portföyünüz İçin Tek Merkezi Sistem.",
  },
  scene2: {
    badge: "B2B PORTFÖY YÖNETİMİ",
    headline: "B2B Portföyünüz ve Öncelikli\nMüşterileriniz Tek Listede.",
    highlightWords: ["B2B", "Tek", "Listede."],
    pillars: [
      { key: "import", label: "Hızlı İçe Aktarım" },
      { key: "leads", label: "Aday Yönetimi" },
      { key: "vip", label: "Sıcak / VIP Takibi" },
    ],
  },
  scene3: {
    badge: "İLETİŞİM VE SKOR HAKİMİYETİ",
    headline: "İletişim Detayları ve\nMüşteri Skoru Karşınızda.",
    highlightWords: ["İletişim", "Müşteri", "Skoru"],
    tags: ["Sıcaklık Skalası", "Alım İhtimali", "Kurumsal Segment"],
  },
  scene4: {
    badge: "7 SEKMELİ MÜŞTERİ KARTI",
    headline: "Notlar, Siparişler, Belgeler ve\nİlişkili Kişiler Tek Kartta.",
    highlightWords: ["İlişkili", "Kişiler", "Tek", "Kartta."],
    sub: "7 Sekmeli Müşteri Yönetimi • Çoklu İletişim Kişisi Görünümü",
    tabs: [
      "Genel Bilgiler",
      "Notlar & Aktivite",
      "Sohbet",
      "Satış & Siparişler",
      "Belgeler",
      "Görevler",
      "İlişkili Kişiler",
    ],
  },
  scene5: {
    brandLabel: "ÇİÇEKANA ERP",
    slogan: "Müşteri Portföyünüzü Tüm\nOperasyonunuzla Birleştirin.",
    sloganHighlights: ["Tüm", "Operasyonunuzla"],
    finalMessage: "Müşterilerinizi Tanımanın ve Yönetmenin En Net Yolu.",
    cta: "Çiçekana ERP'yi Keşfedin.",
    ctaSub: "Detaylar Biyografideki Bağlantıda.",
  },
} as const;

