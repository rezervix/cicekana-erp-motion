import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

export const FONT_TOUR_DISPLAY = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

export const FONT_TOUR_UI = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

/**
 * Corporate white-background B2B SaaS design system for Çiçekana ERP Tour Operators Video (V5).
 * Matches the established corporate visual identity of previous Çiçekana ERP videos.
 */
export const BRAND_TOUR = {
  white: "#FFFFFF",
  bgSoft: "#F8FAFC",
  borderLight: "#E2E8F0",
  navyDark: "#040B14",
  petrolDeep: "#0A1D2E",
  cyan: "#06B6D4",
  cyanSecondary: "#00C2D1",
  cyanSoft: "rgba(6, 182, 212, 0.10)",
  cyanBorder: "rgba(6, 182, 212, 0.45)",
  cyanGlow: "rgba(6, 182, 212, 0.18)",
  emerald: "#10B981",
  amber: "#F59E0B",
  textPrimary: "#0F172A",
  textSecondary: "#64748B",
  shadowSoft: "0 4px 12px rgba(15, 23, 42, 0.06)",
  shadowElevated: "0 8px 24px rgba(15, 23, 42, 0.09)",
} as const;

export const VIDEO_TOUR = {
  fps: 30,
  width: 1920,
  height: 1080,
} as const;

export const SCREEN_NATIVE = {
  width: 1366,
  height: 768,
} as const;

/**
 * Validated ERP Screenshots from public/assets/icerikler/
 * Strictly excludes internal Hotel PMS screens (250-255, 257-260) per Section 4G.
 */
export const TOUR_SCREENS = {
  // A. Tur yönetimi, saha ve B2B iş ortakları
  turizmPano: "assets/icerikler/Turizm & Ağırlama Sektörel Yönetim Panosu.png",
  turlar: "assets/icerikler/Ekran Görüntüsü (261).png",
  rehberSahasi: "assets/icerikler/Ekran Görüntüsü (262).png",
  b2bOverview: "assets/icerikler/Ekran Görüntüsü (263).png",
  b2bPool: "assets/icerikler/Ekran Görüntüsü (264).png",

  // D. Araç kiralama ve filo yönetimi
  filoMerkez: "assets/icerikler/Araç Kiralama (Rent-a-Car) Operasyon & Sözleşme Merkezi.png",
  filoGantt:
    "assets/icerikler/Araç Kiralama (Rent-a-Car) Operasyon & Sözleşme Merkezi Araç Müsaitlik Takvimi.png",
  filoSozlesme:
    "assets/icerikler/Araç Kiralama (Rent-a-Car) Operasyon & Sözleşme Merkezi Rezervasyon ve Sözleşme.png",
  filoTeslimIade:
    "assets/icerikler/Araç Kiralama (Rent-a-Car) Operasyon & Sözleşme Merkezi Teslim & İade.png",
  filoHgsCeza: "assets/icerikler/Ekran Görüntüsü (245).png",
  filoSinifTarife: "assets/icerikler/Ekran Görüntüsü (246).png",
  filoSurucuKvkk: "assets/icerikler/Ekran Görüntüsü (247).png",
  filoKabis: "assets/icerikler/Ekran Görüntüsü (248).png",
  filoKarliRapor: "assets/icerikler/Ekran Görüntüsü (249).png",

  // E. CRM, ekip ve insan kaynakları
  crmMusteriler: "assets/icerikler/Ekran Görüntüsü (265).png",
  ekipYukDenetim: "assets/icerikler/Ekran Görüntüsü (267).png",
  ikYetenekHavuzu: "assets/icerikler/Ekran Görüntüsü (268).png",
  personelTalepleri: "assets/icerikler/Ekran Görüntüsü (269).png",
  kullaniciYetki: "assets/icerikler/Ekran Görüntüsü (270).png",

  // F. Finans ve genel yönetim
  kurumsalFinans: "assets/icerikler/Ekran Görüntüsü (266).png",
  gostergePaneli: "assets/icerikler/Gösterge Paneli.png",
  takvim: "assets/icerikler/Takvim.png",

  // G. Konaklama ve oda allotmanı
  acentaKontenjani: "assets/icerikler/Ekran Görüntüsü (256).png",
} as const;

export const OFFICIAL_LOGO_TOUR = {
  src: "assets/logo/cicekana-erp-logo.png",
  width: 1536,
  height: 1024,
  crop: { x: 164, y: 298, w: 1228, h: 442 },
} as const;

export const AUDIO_TOUR = {
  voiceover: "audio/cicekana-erp-v5/turfirması.mp3",
  music: "assets/audio/v4/music/bg_tech_full.mp3",
} as const;

export const DISCLAIMER_TOUR =
  "Görüntüler Çiçekana ERP demo ortamından alınmıştır; ekrandaki veriler örnektir.";
