import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  CLAMP,
  TourBottomStrip,
  TourScreenViewport,
  TourTopHeader,
  TourWhiteBackdrop,
} from "../TourUi";
import { TOUR_SCREENS } from "../theme";

/**
 * SAHNE 11 — FİNANS VE GENEL YÖNETİM (800 frames | 323.41s - 349.65s | Global start: frame 9696)
 * Kullanılan Gerçek Ekranlar:
 * - Ekran Görüntüsü (266).png (Kurumsal Finans — ₺1.250.000 gelir, ₺480.000 gider, +₺770.000 net kasa)
 * - Gösterge Paneli.png (Genel ERP Yönetim Panosu — 142 müşteri, 28 aktif proje, ₺1.250.000 aylık gelir)
 * - Takvim.png (Genel Şirket Takvimi — Randevu, alınacak/yapılacak ödeme, özel gün/tatil)
 *
 * Seslendirme Akışı (Local frame = Global frame - 9696):
 * - local   9..177 (323.52s..329.09s): "Finansal tarafta ise kurumsal finans paneli işletmenizin gelir ve giderlerini,"
 * - local 189..462 (329.49s..338.59s): "net kasa durumunu ve nakit akışını görüntülemenizi sağlar."
 * - local 472..580 (338.93s..342.53s): "Genel gösterge paneli ve şirket takvimiyle de"
 * - local 586..788 (342.74s..349.45s): "şirketinizin finansal ve operasyonel gündemini tek bir yönetim yapısı içerisinde takip edebilirsiniz."
 */
export const Scene11FinanceAndManagement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const dashboardIn = spring({
    frame: frame - 465,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });
  const calendarIn = spring({
    frame: frame - 615,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });

  let headline = "Kurumsal Finans: Gelir, Gider, Net Kasa Durumu ve Nakit Akışı";
  if (frame >= 620) {
    headline = "Şirket Takvimi: Ödemeler, Randevular ve Operasyon Gündemi";
  } else if (frame >= 468) {
    headline = "Genel Gösterge Paneli: Aylık Ciro, Aktif Projeler ve Net Bilanço";
  }

  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={11}
        moduleTag="KURUMSAL FİNANS, GENEL GÖSTERGE PANELİ VE ŞİRKET TAKVİMİ"
      />

      <TourTopHeader
        kicker="FİNANSAL VE GENEL İŞLETME YÖNETİMİ"
        headline={headline}
        pills={[
          { label: "Kurumsal Finans (+₺770.000 Net Kasa)", activeFrom: 0, activeTo: 467 },
          { label: "Genel Gösterge Paneli", activeFrom: 468, activeTo: 619 },
          { label: "Şirket Takvimi & Ödemeler", activeFrom: 620, activeTo: 800 },
        ]}
      />

      {/* 11A (0..478): Ekran Görüntüsü (266).png — Kurumsal Finans (Gerçek metrikler korunarak) */}
      {frame < 480 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [465, 478], [1, 0], CLAMP),
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.kurumsalFinans}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 365, scale: 1.0 },
              { at: 95, cx: 480, cy: 265, scale: 1.2 },
              { at: 265, cx: 460, cy: 485, scale: 1.18 },
              { at: 462, cx: 683, cy: 380, scale: 1.04 },
            ]}
            highlights={[
              {
                x: 62,
                y: 182,
                w: 750,
                h: 92,
                step: 1,
                label:
                  "Toplam Gelir: ₺1.250.000 (Giriş) · Toplam Gider: ₺480.000 (Çıkış) · Net Durum: +₺770.000 (Kasa)",
                labelPosition: "top",
                from: 12,
                to: 462,
              },
              {
                x: 68,
                y: 294,
                w: 604,
                h: 376,
                step: 2,
                label: "Nakit Akışı & Aylık Gelir-Gider Trendleri",
                labelPosition: "bottom",
                from: 192,
                to: 462,
              },
              {
                x: 696,
                y: 294,
                w: 604,
                h: 376,
                step: 3,
                label: "Kategori Bazlı Harcama Dağılımı",
                labelPosition: "bottom",
                from: 295,
                to: 462,
              },
            ]}
          />
        </div>
      )}

      {/* 11B (465..628): Gösterge Paneli.png — Genel Yönetim Panosu */}
      {frame >= 463 && frame < 630 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(dashboardIn, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [615, 628], [1, 0], CLAMP),
            transform: `translateX(${interpolate(dashboardIn, [0, 1], [30, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.gostergePaneli}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 465, cx: 683, cy: 365, scale: 1.02 },
              { at: 545, cx: 683, cy: 410, scale: 1.08 },
              { at: 618, cx: 683, cy: 390, scale: 1.05 },
            ]}
            highlights={[
              {
                x: 62,
                y: 192,
                w: 1218,
                h: 88,
                step: 1,
                label:
                  "Genel Gösterge Paneli: 142 Müşteri · 28 Aktif Proje · 45 Potansiyel · ₺1.250.000 Aylık Gelir",
                labelPosition: "top",
                from: 474,
                to: 616,
              },
              {
                x: 68,
                y: 314,
                w: 814,
                h: 376,
                step: 2,
                label: "Gelir / Gider Analizi · Net Kâr / Zarar (₺770.000 Net Bilanço)",
                labelPosition: "bottom",
                from: 515,
                to: 616,
              },
            ]}
          />
        </div>
      )}

      {/* 11C (615..800): Takvim.png — Şirket Takvimi */}
      {frame >= 613 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(calendarIn, [0, 0.35], [0, 1], CLAMP),
            transform: `translateX(${interpolate(calendarIn, [0, 1], [30, 0], CLAMP)}px)`,
          }}
        >
          <TourScreenViewport
            src={TOUR_SCREENS.takvim}
            stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
            cameraKeyframes={[
              { at: 615, cx: 683, cy: 365, scale: 1.02 },
              { at: 700, cx: 640, cy: 340, scale: 1.1 },
              { at: 795, cx: 683, cy: 365, scale: 1.04 },
            ]}
            highlights={[
              {
                x: 62,
                y: 162,
                w: 620,
                h: 42,
                step: 1,
                label:
                  "Takvim Kategorileri: Müşteri Randevusu · Alınacak Ödeme · Yapılacak Ödeme · Hatırlatıcı · Özel Gün",
                labelPosition: "top",
                from: 624,
                to: 790,
              },
              {
                x: 68,
                y: 220,
                w: 1230,
                h: 484,
                step: 2,
                label: "Aylık, Haftalık ve Ajanda Görünümünde Finansal ve Operasyonel Takvim",
                labelPosition: "bottom",
                from: 665,
                to: 790,
              },
            ]}
          />
        </div>
      )}

      <TourBottomStrip
        items={[
          { step: "1", label: "Kurumsal Finans (Gelir · Gider · Net Kasa)", at: 9, activeUntil: 467 },
          { step: "2", label: "Genel Gösterge Paneli & Net Bilanço", at: 468, activeUntil: 619 },
          { step: "3", label: "Şirket Takvimi & Ödeme Gündemi", at: 620 },
        ]}
      />
    </AbsoluteFill>
  );
};
