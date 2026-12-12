import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

// Load crisp web fonts with full Turkish character coverage (latin-ext)
export const FONT_DISPLAY = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

export const FONT_UI = loadInter("normal", {
  weights: ["400", "500", "600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

// Exact brand color palette sampled from public/assets/logo/cicekana-erp-logo.png
export const BRAND = {
  navy: "#07254A",
  navyDeep: "#031227",
  navyMid: "#0B3162",
  azure: "#177DF9",
  azureBright: "#268EF6",
  cyanAccent: "#38BDF8",
  studioWhite: "#FEFEFE",
  slateLight: "#F4F7FB",
  slateSoft: "#E6EEF8",
  erpCanvas: "#080A09",
  textDark: "#07254A",
  textMuted: "#475569",
  textLight: "#F8FAFC",
  alertRed: "#EF4444",
  alertRedGlow: "rgba(239, 68, 68, 0.28)",
  successGreen: "#10B981",
  successGreenGlow: "rgba(16, 185, 129, 0.24)",
  amber: "#F59E0B",
  aluminumDark: "#141D2B",
  aluminumMid: "#334155",
  aluminumSilver: "#CBD5E1",
} as const;

export const VIDEO_V4 = {
  fps: 30,
  width: 1080,
  height: 1920,
  // Meta Instagram / Facebook Reels safe margins (px)
  safeTop: 210,
  safeBottom: 290,
  safeSide: 68,
} as const;

export const TRANSITION_FRAMES = 15;

// 6 scenes - (5 transitions * 15 frames = 75 overlap) = 960 frames = 32.00s @ 30fps
export const DEFAULT_SCENE_DURATIONS = [135, 195, 225, 195, 165, 120] as const;

export const SCREENS = {
  satinAlma: "assets/screenshots/Akıllı Satın Alma & Tedarik Yönetimi.png",
  omnichannel: "assets/screenshots/Omnichannel Sipariş, Lojistik & E-Dönüşüm.png",
  stok: "assets/screenshots/Stok Kartları & Envanter Yönetimi.png",
  wms: "assets/screenshots/Depo Yönetim Sistemi (WMS).png",
} as const;

export interface CropRect {
  x: number;
  y: number;
  w: number;
  h: number;
}

// Clean ROIs verified against 1366x768 screenshots: strips demo banner & Daron AMA AI pill
export const SCREEN_CROPS: Record<string, CropRect> = {
  satinAlmaClean: { x: 72, y: 54, w: 1294, h: 638 },
  satinAlmaRopFocus: { x: 86, y: 525, w: 1270, h: 170 },
  omnichannelClean: { x: 72, y: 54, w: 1294, h: 638 },
  omnichannelOrderFocus: { x: 88, y: 488, w: 1066, h: 270 },
  stokClean: { x: 24, y: 54, w: 1318, h: 706 },
  stokRowsFocus: { x: 72, y: 392, w: 1266, h: 368 },
  wmsClean: { x: 72, y: 54, w: 1294, h: 638 },
};

// Official logo metrics measured via pixel bounding-box histogram
export const OFFICIAL_LOGO = {
  src: "assets/logo/cicekana-erp-logo.png",
  width: 1536,
  height: 1024,
  crop: { x: 164, y: 298, w: 1228, h: 442 },
} as const;

export const AUDIO_V4 = {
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

export const DISCLAIMER_V4 =
  "Görüntüler Çiçekana ERP canlı demo ortamından alınmıştır; veriler örnektir.";

export const COPY_V4 = {
  scene1: {
    badge: "KRİTİK STOK RİSKİ",
    headline: "STOK BİTTİĞİNDE\nGEÇ KALMAYIN",
    highlight: ["BİTTİĞİNDE", "GEÇ"],
    sub: "TÜKENDİ (0 STOK) durumuna düşen kalemler anında görünür.",
    voScript: "Kritik bir ürün tükendiğinde... bunu müşterinizden sonra fark etmeyin.",
  },
  scene2: {
    badge: "OMNICHANNEL KOMUTA MERKEZİ",
    headline: "TÜM KANALLAR\nTEK MERKEZDE",
    highlight: ["KANALLAR", "MERKEZDE"],
    channels: ["Trendyol", "Hepsiburada", "Shopify", "B2B"],
    voScript:
      "Çiçekana ERP ile Trendyol, Hepsiburada, Shopify ve B2B siparişleriniz tek komuta merkezinde toplanır.",
  },
  scene3: {
    badge: "CANLI STOK SENKRONİZASYONU",
    headline: "SİPARİŞ GELDİĞİ AN\nSTOK OTOMATİK GÜNCELLENİR",
    highlight: ["SİPARİŞ", "OTOMATİK"],
    syncNote: "Satış veya sipariş gerçekleştiğinde ilgili stok kartı anında güncellenir.",
    voScript:
      "Bir sipariş geldiği an, tüm stok kartlarınız gerçek zamanlı ve otomatik olarak güncellenir.",
  },
  scene4: {
    badge: "DEPO YÖNETİM SİSTEMİ (WMS)",
    headline: "MAL KABULDEN SEVKİYATA\nTAM DEPO KONTROLÜ",
    highlight: ["MAL KABULDEN", "KONTROLÜ"],
    steps: [
      "1. Mal Kabul",
      "2. Kalite Kontrol",
      "3. Rafa Yerleştirme",
      "4. Sipariş Toplama",
      "5. Paket & Sevkiyat",
    ],
    voScript: "Mal kabulden paketleme ve sevkiyata kadar her depo adımı canlı izlenir.",
  },
  scene5: {
    badge: "AKILLI SATIN ALMA (ROP)",
    headline: "KRİTİK EŞİKTE\nTEK TIKLA TEDARİK",
    highlight: ["TEK TIKLA", "TEDARİK"],
    actionLabel: "Sipariş Aç • 80 Adet (₺5.440)",
    voScript:
      "Kritik eşiğe inen ürünlerde akıllı satın alma devreye girer; önerilen siparişi tek tıkla başlatırsınız.",
  },
  scene6: {
    ctaMain: "İşletmenizi tek merkezden yönetin.",
    ctaSub: "Detaylar biyografideki bağlantıda.",
    voScript: "Çiçekana ERP. Tüm operasyonunuz tek merkezde, kontrol sizde.",
  },
} as const;
