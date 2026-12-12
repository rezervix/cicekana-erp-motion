import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

// Turkish-capable typography (latin + latin-ext)
export const FONT_DISPLAY = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

export const FONT_UI = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

/**
 * Exact Çiçekana ERP Brand Identity Palette (Section 3)
 * Navy & Petrol Blue surfaces paired with Cyan / Turquoise accents.
 * Zero forest-green / emerald background bias.
 */
export const BRAND_HR = {
  // Primary & Secondary Backgrounds
  canvas: "#040B14",
  canvasElevated: "#0A1D2E",
  surfaceCard: "#071625",
  stageSurface: "#050E1A",
  borderHairline: "rgba(255, 255, 255, 0.11)",

  // Primary & Secondary Accents
  cyan: "#06B6D4",
  cyanVivid: "#00C2D1",
  cyanBright: "#38D9F5",
  gradientStart: "#0891B2",
  gradientEnd: "#14B8A6",

  // Glow & Frame Borders
  glow: "rgba(6, 182, 212, 0.25)",
  tint: "rgba(6, 182, 212, 0.14)",
  cardBorder: "rgba(6, 182, 212, 0.45)",

  // Typography
  textPrimary: "#F8FAFC",
  textSecondary: "#94A3B8",
  textSoft: "#CBD5E1",

  // Subtle semantic contrast for Scene 1 scattered tension cards
  amber: "#F59E0B",
  amberSoft: "rgba(245, 158, 11, 0.14)",
  coral: "#FB7185",
  coralSoft: "rgba(251, 113, 133, 0.14)",
  studioWhite: "#FEFEFE",
} as const;

export const VIDEO_HR = {
  fps: 30,
  width: 1080,
  height: 1920,
  // Reels-safe margins (Instagram & Facebook Reels compatible)
  safeTop: 152,
  safeSide: 44,
  safeRightLower: 88, // Extra right clearance below y=980 for Reels action rail
  safeBottom: 220,
  stageW: 992, // 1080 - 44 * 2
} as const;

export interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export type HrScreenKey = "ik" | "ptm";

export const HR_SCREENS = {
  ik: {
    src: "assets/screenshots/İnsan Kaynakları.png",
    width: 1366,
    height: 768,
  },
  ptm: {
    src: "assets/screenshots/Personel Talep Merkezi.png",
    width: 1366,
    height: 768,
  },
} as const;

/**
 * Pixel-verified crop & spotlight rects on the 1366x768 real ERP screenshots.
 * Every workspace clip starts at y >= 104 (omitting top demo strip y=0..45 and
 * utility/initials bar y=46..102) and stays clear of bottom-right "Daron AMA AI"
 * floating pill (x >= 1138, y >= 700).
 */
export const HR_RECTS = {
  // İnsan Kaynakları.png (ik)
  ikWorkspaceClean: { x: 90, y: 104, w: 1270, h: 594 } satisfies CropRect,
  ikHeaderTitle: { x: 96, y: 112, w: 456, h: 72 } satisfies CropRect,
  ikViewTabs: { x: 936, y: 118, w: 252, h: 46 } satisfies CropRect,
  ikNewCandidateBtn: { x: 1196, y: 118, w: 146, h: 46 } satisfies CropRect,
  ikKpiRow: { x: 96, y: 196, w: 1244, h: 90 } satisfies CropRect,
  ikKpiTotal: { x: 96, y: 198, w: 230, h: 86 } satisfies CropRect,
  ikKpiInterview: { x: 408, y: 198, w: 224, h: 86 } satisfies CropRect,
  ikKpiHired: { x: 726, y: 198, w: 196, h: 86 } satisfies CropRect,
  ikKpiRejected: { x: 1042, y: 198, w: 204, h: 86 } satisfies CropRect,
  ikFilterBar: { x: 96, y: 304, w: 460, h: 48 } satisfies CropRect,
  ikKanbanAll: { x: 96, y: 362, w: 1266, h: 338 } satisfies CropRect,
  ikColBasvurdu: { x: 98, y: 364, w: 308, h: 242 } satisfies CropRect,
  ikColMulakat: { x: 422, y: 364, w: 308, h: 334 } satisfies CropRect,
  ikColTeklif: { x: 746, y: 364, w: 308, h: 242 } satisfies CropRect,
  ikColIseAlindi: { x: 1070, y: 364, w: 292, h: 334 } satisfies CropRect,

  // Personel Talep Merkezi.png (ptm)
  ptmWorkspaceCleanUpper: { x: 90, y: 104, w: 1270, h: 592 } satisfies CropRect,
  ptmTableAndStatusClean: { x: 92, y: 104, w: 1030, h: 656 } satisfies CropRect,
  ptmHeaderTitle: { x: 96, y: 112, w: 410, h: 70 } satisfies CropRect,
  ptmSearchAndNew: { x: 952, y: 118, w: 390, h: 52 } satisfies CropRect,
  ptmKpiRow: { x: 96, y: 196, w: 1248, h: 134 } satisfies CropRect,
  ptmKpiPending: { x: 98, y: 198, w: 304, h: 128 } satisfies CropRect,
  ptmKpiBudget: { x: 412, y: 198, w: 304, h: 128 } satisfies CropRect,
  ptmKpiOpen: { x: 726, y: 198, w: 304, h: 128 } satisfies CropRect,
  ptmKpiTotal: { x: 1040, y: 198, w: 304, h: 128 } satisfies CropRect,
  ptmCategoryTabs: { x: 98, y: 346, w: 502, h: 48 } satisfies CropRect,
  ptmFilterToggle: { x: 1084, y: 346, w: 258, h: 48 } satisfies CropRect,
  ptmTableHeader: { x: 98, y: 416, w: 1018, h: 64 } satisfies CropRect,
  ptmRow1: { x: 98, y: 480, w: 1014, h: 70 } satisfies CropRect,
  ptmRow2: { x: 98, y: 550, w: 1014, h: 70 } satisfies CropRect,
  ptmRow3: { x: 98, y: 620, w: 1014, h: 70 } satisfies CropRect,
  ptmRow4: { x: 98, y: 690, w: 1014, h: 68 } satisfies CropRect,
} as const;

export interface PrivacyMaskRect extends CropRect {
  kind: "candidate-name";
}

/**
 * Coordinate-locked privacy masks for candidate full names on İnsan Kaynakları.png.
 * Preserves star rating (★ 4 / ★ 5), position, department, and stage dropdown cleanly unblurred.
 */
export const HR_PRIVACY_MASKS: Record<HrScreenKey, readonly PrivacyMaskRect[]> = {
  ik: [
    // Col 1: Başvurdu -> Barış Tekin (keeps ★ 4 and position crisp)
    { x: 124, y: 442, w: 124, h: 30, kind: "candidate-name" },
    // Col 2: Mülakat -> Ayşe Polat & Derya Çetin
    { x: 438, y: 442, w: 120, h: 30, kind: "candidate-name" },
    { x: 438, y: 596, w: 126, h: 25, kind: "candidate-name" },
    // Col 3: Teklif Aşaması -> Emre Yıldırım
    { x: 752, y: 442, w: 138, h: 30, kind: "candidate-name" },
    // Col 4: İşe Alındı -> Selin Güneş, Kerem Aksoy, Merve Şimşek
    { x: 1068, y: 442, w: 132, h: 30, kind: "candidate-name" },
    { x: 1068, y: 596, w: 140, h: 25, kind: "candidate-name" },
    { x: 1068, y: 722, w: 144, h: 30, kind: "candidate-name" },
  ],
  ptm: [],
};

export const OFFICIAL_LOGO_HR = {
  src: "assets/logo/cicekana-erp-logo.png",
  width: 1536,
  height: 1024,
  crop: { x: 164, y: 298, w: 1228, h: 442 } satisfies CropRect,
} as const;

export const AUDIO_HR = {
  voiceover: "audio/cicekana-erp-v5/insankaynakları.mp3",
  music: "assets/audio/v4/music/bg_tech_full.mp3",
  sfx: {
    intro: "assets/audio/sfx/whoosh.mp3",
    whoosh: "assets/audio/v4/sfx/whoosh.wav",
    whip: "assets/audio/v4/sfx/whip.wav",
    click: "assets/audio/sfx/click.mp3",
    mouseClick: "assets/audio/v4/sfx/mouse-click.wav",
    switch: "assets/audio/v4/sfx/switch.wav",
    ping: "assets/audio/sfx/ping.mp3",
    pop: "assets/audio/sfx/pop.mp3",
    chime: "assets/audio/sfx/chime.mp3",
    shutter: "assets/audio/v4/sfx/shutter-modern.wav",
    resolve: "assets/audio/v4/sfx/ding.wav",
  },
} as const;

export const DISCLAIMER_HR =
  "Örnek demo verileri • Aday isimleri gizlilik amacıyla maskelenmiştir";

/**
 * Truthful, verification-compliant Turkish screen copy aligned to the storyboard,
 * voiceover flow, and actual UI screenshots (avoids unverified "anlık" text claims).
 */
export const COPY_HR = {
  scene1: {
    badge: "İK & PERSONEL SÜREÇLERİ",
    headline: "Personel Süreçleriniz\nHâlâ Dağınık mı?",
    highlightWords: ["Hâlâ", "Dağınık", "mı?"],
    sub: "Başvurular • İzinler • Avanslar • Donanım",
    scatteredCards: [
      { title: "Özgeçmiş?", tag: "E-posta / Klasör", accent: "amber" as const },
      { title: "İzin?", tag: "Mesaj / Form", accent: "coral" as const },
      { title: "Avans?", tag: "Ayrı Tablo", accent: "amber" as const },
      { title: "Donanım?", tag: "Farklı Kanal", accent: "coral" as const },
    ],
  },
  scene2: {
    badge: "MERKEZİ YÖNETİM",
    headline: "Dağınık Süreçlere Son.",
    highlightWords: ["Son."],
    sub: "Çiçekana ERP ile Tek Merkezden Yönetim",
  },
  scene3: {
    badge: "MODÜL 01 • İK OPERASYONLARI",
    headline: "İnsan Kaynakları &\nYetenek Havuzu",
    highlightWords: ["Yetenek", "Havuzu"],
    subOverview: "Başvuruları ve Aday Havuzunu Tek Ekranda İzleyin",
    subKanban: "Başvurudan İşe Alıma: Kanban ile Aşama Takibi",
    kpis: [
      { label: "TOPLAM BAŞVURU", value: "7", tag: "Aday" },
      { label: "MÜLAKAT AŞAMASINDA", value: "2", tag: "Görüşme" },
      { label: "İŞE ALINANLAR", value: "3", tag: "Kabul" },
      { label: "REDDEDİLENLER", value: "0", tag: "Elendi" },
    ],
    columns: [
      { label: "Başvurdu", count: "1" },
      { label: "Mülakat", count: "2" },
      { label: "Teklif Aşaması", count: "1" },
      { label: "İşe Alındı", count: "3" },
    ],
  },
  scene4: {
    badge: "MODÜL 02 • ÇALIŞAN TALEPLERİ",
    headline: "Personel Talep\nMerkezi",
    highlightWords: ["Talep", "Merkezi"],
    subCategories: "İzin • Avans • IT Donanım • Ofis & Satın Alma",
    subControl: "Bekleyen Onaylar ve Harcama Bütçesi Kontrol Altında",
    categories: ["Tümü", "Finans", "IT", "İzinler", "Ofis", "Satın Alma"],
    tableRows: [
      { id: "REQ-0432", category: "Finans / Avans", status: "Beklemede" },
      { id: "REQ-0431", category: "İzinler / İK", status: "Onaylandı" },
      { id: "REQ-0430", category: "IT / Donanım", status: "Beklemede" },
      { id: "REQ-0429", category: "Ofis / Lojistik", status: "Tamamlandı" },
    ],
    kpis: [
      { label: "ONAY BEKLEYEN", value: "2 Adet", tag: "Bekleyen" },
      { label: "BU AYKİ HARCAMA", value: "₺23.500", tag: "Finans" },
      { label: "AÇIK TALEPLERİM", value: "5 Adet", tag: "Aktif" },
      { label: "TOPLAM KAYIT", value: "6 Adet", tag: "Arşiv" },
    ],
  },
  scene5: {
    badge: "BİRLEŞİK YÖNETİM",
    headline: "İşe Alımdan\nTalep Yönetimine",
    highlightWords: ["Talep", "Yönetimine"],
    sub: "Tek Sistem. Tam Kontrol.",
  },
  scene6: {
    brandLabel: "ÇİÇEKANA ERP",
    closingHeadline: "Çiçekana ERP'yi\nKeşfedin.",
    cta: "Detaylar biyografideki bağlantıda.",
  },
} as const;

