import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TourBottomStrip,
  TourScreenViewport,
  TourTopHeader,
  TourWhiteBackdrop,
} from "../TourUi";
import { TOUR_SCREENS } from "../theme";

/**
 * SAHNE 04 — REHBER VE ŞOFÖR MOBİL SAHA ARAYÜZÜ (1195 frames | 122.08s - 161.50s | Global start: frame 3656)
 * Kullanılan Gerçek Ekran: Ekran Görüntüsü (262).png (Cihaz/telefon maketi olmadan, büyük ve okunabilir gerçek arayüz)
 * Seslendirme Akışı (Local frame = Global frame - 3656):
 * - local  12..121 (122.28s..125.91s): "Peki, tur başladığında yolcuların takibini nasıl yapacaksınız?"
 * - local 131..250 (126.23s..130.21s): "İşte burada rehber ve şoför mobil saha ekranı devreye giriyor."
 * - local 261..457 (130.57s..137.09s): "Saha ekibiniz, kendilerine ait mobil arayüz üzerinden görevli oldukları tura ve yolcu listesine ulaşabilir."
 * - local 466..585 (137.39s..141.37s): "Yolcuların hangi duraktan, saat kaçta katılacağını görüntüleyebilir."
 * - local 595..795 (141.69s..148.37s): "Yolcu araca bindiğinde bindi, katılmadığındaysa gelmedi seçeneğiyle yoklama kaydını güncelleyebilirler."
 * - local 806..964 (148.72s..154.00s): "Ayrıca manifesto PDF işlemi üzerinden yolcu listesi çıktısına erişebilirler."
 * - local 972..1186(154.28s..161.39s): "Böylece ofiste hazırlanan tur organizasyonuyla sahadaki yolcu kontrolü aynı operasyonun parçaları haline gelir."
 */
export const Scene04MobileField: React.FC = () => {
  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={4}
        moduleTag="REHBER SAHASI · REHBER VE ŞOFÖR MOBİL SAHA EKRANI"
      />

      <TourTopHeader
        kicker="SAHA OPERASYONU VE YOLCU YOKLAMASI"
        headline="Rehber & Şoför Mobil Saha Ekranı"
        subtitle="Durak bazlı yolcu listesi, Bindi / Gelmedi yoklama kaydı ve Manifesto PDF çıktısı"
        pills={[
          { label: "Tur & Yolcu Listesi", activeFrom: 0, activeTo: 465 },
          { label: "Durak & Saat Takibi", activeFrom: 466, activeTo: 594 },
          { label: "Bindi / Gelmedi Yoklama", activeFrom: 595, activeTo: 805 },
          { label: "Manifesto PDF Çıktısı", activeFrom: 806, activeTo: 1195 },
        ]}
      />

      <TourScreenViewport
        src={TOUR_SCREENS.rehberSahasi}
        stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
        cameraKeyframes={[
          // 1. Wide view of the mobile field interface
          { at: 0, cx: 710, cy: 360, scale: 1.06 },
          // 2. Zoom onto Rehber & Şoför Mobil Saha Ekranı header & tour selector
          { at: 135, cx: 713, cy: 235, scale: 1.32 },
          { at: 265, cx: 713, cy: 295, scale: 1.28 },
          { at: 450, cx: 713, cy: 350, scale: 1.24 },
          // 3. Focus on pickup stop & time (Durak: 06:30 Kadıköy Evlendirme)
          { at: 485, cx: 560, cy: 380, scale: 1.38 },
          { at: 585, cx: 560, cy: 380, scale: 1.38 },
          // 4. Focus on Bindi (Check-In) / Bindi / Gelmedi buttons
          { at: 625, cx: 880, cy: 390, scale: 1.42 },
          { at: 790, cx: 880, cy: 430, scale: 1.36 },
          // 5. Focus on Manifesto PDF button at top-right of the tour bar
          { at: 830, cx: 840, cy: 245, scale: 1.42 },
          { at: 960, cx: 840, cy: 245, scale: 1.42 },
          // 6. Full readable view of the mobile field screen
          { at: 1030, cx: 713, cy: 395, scale: 1.15 },
          { at: 1190, cx: 713, cy: 395, scale: 1.12 },
        ]}
        highlights={[
          // 1. Mobile Field Header
          {
            x: 332,
            y: 104,
            w: 762,
            h: 82,
            step: 1,
            label: "Rehber & Şoför Mobil Saha Ekranı · Operasyon · Çevrimiçi",
            labelPosition: "top",
            from: 120,
            to: 260,
          },
          // 2. Tour Selector & Passenger List
          {
            x: 344,
            y: 204,
            w: 612,
            h: 50,
            step: 2,
            label: "Görevli Tur Seçimi: TUR-2026-08 — Safranbolu & Amasra 2 Günlük Miras Turu",
            labelPosition: "top",
            from: 261,
            to: 465,
          },
          {
            x: 332,
            y: 274,
            w: 762,
            h: 214,
            label: "Koltuk Sıralı Yolcu Listesi (K:1, K:2, K:3...)",
            labelPosition: "bottom",
            from: 320,
            to: 465,
          },
          // 3. Stop & Time details
          {
            x: 340,
            y: 276,
            w: 395,
            h: 138,
            step: 3,
            label: "Biniş Durağı ve Saati: 06:30 Kadıköy Evlendirme · Maskeli İletişim",
            labelPosition: "top",
            from: 466,
            to: 594,
          },
          // 4. Bindi / Gelmedi attendance buttons
          {
            x: 844,
            y: 276,
            w: 244,
            h: 210,
            step: 4,
            label: "Yolcu Yoklama Durumu: Bindi (Check-In) · Bindi · Gelmedi",
            labelPosition: "top",
            from: 595,
            to: 804,
          },
          // 5. Manifesto PDF button
          {
            x: 960,
            y: 206,
            w: 130,
            h: 46,
            step: 5,
            label: "Manifesto PDF — Yolcu Listesi Çıktısı",
            labelPosition: "top",
            from: 806,
            to: 970,
          },
          // 6. Full mobile field panel summary
          {
            x: 330,
            y: 104,
            w: 766,
            h: 608,
            label: "Ofiste Planlanan Tur ile Sahadaki Yolcu Kontrolü Tek Operasyonda",
            labelPosition: "top",
            from: 972,
            to: 1185,
          },
        ]}
      />

      <TourBottomStrip
        items={[
          { step: "1", label: "Görevli Tur & Yolcu Listesi", at: 131, activeUntil: 465 },
          { step: "2", label: "Durak & Saat Bilgisi (06:30 Kadıköy)", at: 466, activeUntil: 594 },
          { step: "3", label: "Bindi / Gelmedi Yoklama Kaydı", at: 595, activeUntil: 805 },
          { step: "4", label: "Manifesto PDF Yolcu Listesi Çıktısı", at: 806 },
        ]}
      />
    </AbsoluteFill>
  );
};
