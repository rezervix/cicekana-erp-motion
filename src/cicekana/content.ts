// =============================================================
// ÇİÇEKANA ERP – REKLAM 01 · TÜM METİNLER VE AYARLAR
// Metinler GEÇİCİDİR. Nihai metinleri yalnızca bu dosyada değiştirin.
// =============================================================

export const BRAND = {
  green: "#0F3430",
  yellow: "#E1EA6B",
  white: "#FFFFFF",
  gray50: "#F6F7F6",
  gray100: "#ECEEED",
  gray300: "#C9CFCD",
  gray500: "#7D8784",
  ink: "#0F3430",
  alert: "#E5484D",
  screenBg: "#0B0F0E",
  font: "'Inter', 'Segoe UI', 'Helvetica Neue', Arial, sans-serif",
};

export const VIDEO = {
  fps: 30,
  width: 1080,
  height: 1920,
};

// Sahne süreleri (frame). Toplam = 540 (18 sn).
export const DURATIONS = {
  scene1: 90, // 0–3 sn
  scene2: 90, // 3–6 sn
  scene3: 150, // 6–11 sn
  scene4: 120, // 11–15 sn
  scene5: 90, // 15–18 sn
};

export const SCREENS = {
  satinAlma: "assets/screenshots/Akıllı Satın Alma & Tedarik Yönetimi.png",
  omnichannel: "assets/screenshots/Omnichannel Sipariş, Lojistik & E-Dönüşüm.png",
  stok: "assets/screenshots/Stok Kartları & Envanter Yönetimi.png",
  wms: "assets/screenshots/Depo Yönetim Sistemi (WMS).png",
};

export type SceneText = {
  kicker: string; // küçük üst etiket
  headline: string; // ana başlık (\n ile satır kırılır)
  caption: string; // alt yazı / altyazı alanı
};

export const TEXTS: {
  scene1: SceneText;
  scene2: SceneText;
  scene3: SceneText & { autoNote: string };
  scene4: SceneText;
  scene5: SceneText;
} = {
  scene1: {
    kicker: "STOK PROBLEMİ",
    headline: "Stok bitti,\nhaberiniz yok mu?",
    caption: "Kritik ürünler anında kırmızıya düşer.",
  },
  scene2: {
    kicker: "ÇOK KANALLI SİPARİŞ",
    headline: "Tüm kanallar\ntek merkezde.",
    caption: "Trendyol, Hepsiburada, Shopify ve B2B siparişleri tek ekranda.",
  },
  scene3: {
    kicker: "STOK YÖNETİMİ",
    headline: "Stok her zaman\ngüncel.",
    caption: "Gerçek zamanlı depo bakiyeleri ve LED stok seviyesi.",
    autoNote: "Satış veya sipariş gerçekleştiğinde stok otomatik güncellenir.",
  },
  scene4: {
    kicker: "DEPO OPERASYONLARI",
    headline: "Mal kabulden\nsevkiyata tek akış.",
    caption: "Adım adım WMS iş akışı.",
  },
  scene5: {
    kicker: "AKILLI SATIN ALMA",
    headline: "Otomatik\nsipariş önerisi.",
    caption: "Kritik ürünler için sipariş önerisi tek tıkla.",
  },
};

// Kapanış / CTA – NİHAİ METİN HENÜZ BELİRLENMEDİ.
// Boş bırakılan alanlar videoda gösterilmez; metin girildiğinde otomatik görünür.
export const CTA = {
  tagline: "", // örn. kısa slogan
  ctaText: "", // örn. buton metni
  ctaSub: "", // örn. onaylı web adresi
};

// Resmî logo (orijinal: logo/ÇİÇEKANA ERP Logo Tasarımı.png – birebir kopya).
// 1536×1024, şeffaflık yok (beyaz zemin). crop: logonun beyaz kenar boşluğu
// dışındaki alanı; oran korunarak gösterilir, logo yeniden çizilmez.
export const LOGO = {
  src: "assets/logo/cicekana-erp-logo.png",
  srcW: 1536,
  srcH: 1024,
  crop: { x: 170, y: 300, w: 1220, h: 440 },
};

// Demo verilerinin gerçek müşteri verisi gibi algılanmaması için dipnot.
export const DISCLAIMER =
  "Görüntüler Çiçekana ERP demo ortamından alınmıştır; veriler örnektir.";

