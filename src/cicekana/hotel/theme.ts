import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";

export const FONT_HOTEL_DISPLAY = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

export const FONT_HOTEL_UI = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

/**
 * White-background corporate B2B SaaS design system for Çiçekana ERP Hotel Video.
 * Strictly adheres to Section 3 palette specifications.
 */
export const BRAND_HOTEL = {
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
  textPrimary: "#0F172A",
  textSecondary: "#64748B",
  shadowSoft: "0 4px 12px rgba(15, 23, 42, 0.06)",
  shadowElevated: "0 8px 20px rgba(15, 23, 42, 0.08)",
} as const;

export const VIDEO_HOTEL = {
  fps: 30,
  width: 1920,
  height: 1080,
} as const;

export const SCREEN_NATIVE = {
  width: 1366,
  height: 768,
} as const;

export const HOTEL_SCREENS = {
  turizmPano: "assets/icerikler/Turizm & Ağırlama Sektörel Yönetim Panosu.png",
  pmsOverview: "assets/icerikler/Ekran Görüntüsü (250).png",
  pmsFloorPlan: "assets/icerikler/Ekran Görüntüsü (251).png",
  pmsGantt: "assets/icerikler/Ekran Görüntüsü (252).png",
  pmsReservations: "assets/icerikler/Ekran Görüntüsü (253).png",
  pmsFolio: "assets/icerikler/Ekran Görüntüsü (254).png",
  pmsHousekeeping: "assets/icerikler/Ekran Görüntüsü (255).png",
  pmsAllotment: "assets/icerikler/Ekran Görüntüsü (256).png",
  pmsKbs: "assets/icerikler/Ekran Görüntüsü (257).png",
  pmsRoomTypes: "assets/icerikler/Ekran Görüntüsü (258).png",
  pmsReports: "assets/icerikler/Ekran Görüntüsü (259).png",
  hkMobile: "assets/icerikler/Ekran Görüntüsü (260).png",
  b2bOverview: "assets/icerikler/Ekran Görüntüsü (263).png",
  b2bPool: "assets/icerikler/Ekran Görüntüsü (264).png",
  erpCustomers: "assets/icerikler/Ekran Görüntüsü (265).png",
  erpFinance: "assets/icerikler/Ekran Görüntüsü (266).png",
  erpRequests: "assets/icerikler/Ekran Görüntüsü (269).png",
  erpUsers: "assets/icerikler/Ekran Görüntüsü (270).png",
} as const;

export const OFFICIAL_LOGO_HOTEL = {
  src: "assets/logo/cicekana-erp-logo.png",
  width: 1536,
  height: 1024,
  crop: { x: 164, y: 298, w: 1228, h: 442 },
} as const;

export const AUDIO_HOTEL = {
  voiceover: "audio/cicekana-erp-v5/otellericin.mp3",
  music: "assets/audio/v4/music/bg_tech_full.mp3",
  sfx: {
    whoosh: "assets/audio/v4/sfx/whoosh.wav",
    switch: "assets/audio/v4/sfx/switch.wav",
    click: "assets/audio/v4/sfx/mouse-click.wav",
    ding: "assets/audio/v4/sfx/ding.wav",
    shutter: "assets/audio/v4/sfx/shutter-modern.wav",
  },
} as const;

export const DISCLAIMER_HOTEL =
  "Görüntüler Çiçekana ERP demo ortamından alınmıştır; ekrandaki veriler örnektir.";
