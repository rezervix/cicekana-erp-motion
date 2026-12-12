// =========================================================================
// ÇİÇEKANA ERP – MARKA KİMLİĞİ, RENKLER, METİNLER VE SES AYARLARI (V3)
// Tüm renkler resmî Çiçekana ERP logosunun gerçek piksel değerlerinden türetilmiştir.
// =========================================================================

export const BRAND = {
  // Resmî Logo Renkleri (ÇİÇEKANA ERP Logo Tasarımı.png)
  navy: "#001239", // Logonun ikon ve metin koyu rengi (RGB: 0, 18, 57)
  deepNavy: "#051329", // Koyu kurumsal teknoloji laciverti
  slateNavy: "#0B1E3F", // İkincil lacivert ton
  electricBlue: "#137CFC", // "ERP" ve iç ikon vurgusu (RGB: 19, 124, 252)
  vibrantCyan: "#38BDF8", // Parlak teknoloji mavisi / vurgu
  cyanGlow: "rgba(19, 124, 252, 0.35)",

  // Nötr ve Zemin Renkleri
  pureWhite: "#FFFFFF",
  canvasWhite: "#FEFDFF", // Logo orijinal arka plan rengi (RGB: 254, 253, 255)
  bgLight: "#F8FAFC", // Açık modern SaaS arka planı
  cardBg: "#FFFFFF",
  cardBorder: "rgba(226, 232, 240, 0.85)",
  borderDark: "rgba(255, 255, 255, 0.12)",

  // Tipografi Renkleri
  textPrimary: "#001239",
  textSecondary: "#475569",
  textMuted: "#64748B",
  textLight: "#F8FAFC",

  // Durum Renkleri
  alertRed: "#EF4444",
  alertRedBg: "rgba(239, 68, 68, 0.12)",
  successGreen: "#10B981",
  successGreenBg: "rgba(16, 185, 129, 0.12)",

  // Tipografi
  fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
};

export const VIDEO = {
  fps: 30,
  width: 1080,
  height: 1920,
  totalFrames: 540, // 18 saniye
};

// 18 Saniyelik Sahne Dağılımı (Frame)
export const DURATIONS = {
  scene1: 90, // 0 - 3 sn (Giriş / Kanca: Stok Problemi)
  scene2: 90, // 3 - 6 sn (Omnichannel: Çok Kanallı Sipariş)
  scene3: 150, // 6 - 11 sn (Stok Yönetimi: Otomatik Senkronizasyon)
  scene4: 120, // 11 - 15 sn (WMS & Depo: 5 Adımlı Akış)
  scene5: 90, // 15 - 18 sn (Akıllı Satın Alma & Kapanış CTA)
};

// Gerçek Ekran Görüntüleri
export const SCREENS = {
  satinAlma: "assets/screenshots/Akıllı Satın Alma & Tedarik Yönetimi.png",
  omnichannel: "assets/screenshots/Omnichannel Sipariş, Lojistik & E-Dönüşüm.png",
  stok: "assets/screenshots/Stok Kartları & Envanter Yönetimi.png",
  wms: "assets/screenshots/Depo Yönetim Sistemi (WMS).png",
};

// Resmî Logo (Orijinal PNG)
export const LOGO = {
  src: "assets/logo/cicekana-erp-logo.png",
  width: 1536,
  height: 1024,
  crop: { x: 170, y: 300, w: 1220, h: 440 },
};

// Ses Dosyaları
export const AUDIO = {
  music: "assets/audio/music/bg_tech.mp3",
  vo: {
    scene1: "assets/audio/voiceover/vo_scene1.mp3",
    scene2: "assets/audio/voiceover/vo_scene2.mp3",
    scene3: "assets/audio/voiceover/vo_scene3.mp3",
    scene4: "assets/audio/voiceover/vo_scene4.mp3",
    scene5: "assets/audio/voiceover/vo_scene5.mp3",
  },
  sfx: {
    whoosh: "assets/audio/sfx/whoosh.mp3",
    pop: "assets/audio/sfx/pop.mp3",
    ping: "assets/audio/sfx/ping.mp3",
    click: "assets/audio/sfx/click.mp3",
    chime: "assets/audio/sfx/chime.mp3",
  },
};

// Sahnelerin Kinetik Metinleri ve Altyazıları
export const TEXTS = {
  scene1: {
    badge: "KRİTİK UYARI",
    hook1: "STOK BİTTİ...",
    hook2: "HABERİNİZ YOK MU?",
    sub: "Kritik ürünler anında tespit edilir.",
    vo: "Stok, sipariş ve tedarik süreçleri tek merkezde.",
  },
  scene2: {
    badge: "OMNICHANNEL",
    title1: "TÜM KANALLAR",
    title2: "TEK MERKEZDE",
    channels: ["Trendyol", "Hepsiburada", "Shopify", "B2B"],
    vo: "Tüm pazaryeri siparişleriniz anında elinizde.",
  },
  scene3: {
    badge: "CANLI ENTEGRASYON",
    title1: "SATIŞ ANINDA",
    title2: "OTOMATİK GÜNCELLEME",
    note: "Satış veya sipariş gerçekleştiğinde stoklar anında güncellenir.",
    vo: "Satış anında stoklarınız otomatik güncellenir.",
  },
  scene4: {
    badge: "WMS İŞ AKIŞI",
    title1: "DEPO OPERASYONU",
    title2: "TEK AKIŞTA YÖNETİM",
    steps: [
      "1. Mal Kabul",
      "2. Kalite Kontrol",
      "3. Rafa Yerleştirme",
      "4. Sipariş Toplama",
      "5. Paket & Sevkiyat",
    ],
    vo: "Mal kabulden sevkiyata depo süreçlerinizi tek akışta yönetin.",
  },
  scene5: {
    badge: "AKILLI TEDARİK",
    title: "ÖNERİLEN SİPARİŞ",
    action: "Tek Tıkla Sipariş Aç",
    ctaMain: "Çiçekana ERP'yi keşfedin.",
    ctaSub: "Detaylar biyografideki bağlantıda",
    vo: "Çiçekana ERP. Detaylar biyografideki bağlantıda.",
  },
};

export const DISCLAIMER =
  "Görüntüler Çiçekana ERP demo ortamından alınmıştır; veriler örnektir.";

