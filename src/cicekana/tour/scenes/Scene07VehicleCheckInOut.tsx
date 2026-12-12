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
 * SAHNE 07 — ARAÇ TESLİM VE İADE EKSPERTİZ KONTROLLERİ (252 frames | 232.51s - 240.49s | Global start: frame 6969)
 * Kullanılan Gerçek Ekran: Araç Kiralama (Rent-a-Car) Operasyon & Sözleşme Merkezi Teslim & İade.png
 * Seslendirme Akışı (Local frame = Global frame - 6969):
 * - local  10..103 (232.63s..235.72s): "teslim ve iade işlemlerinde kilometre bilgilerini,"
 * - local 109..241 (235.92s..240.34s): "yakıt seviyelerini ve araç üzerindeki hasarları kayıt altına alabilirsiniz."
 */
export const Scene07VehicleCheckInOut: React.FC = () => {
  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={7}
        moduleTag="ARAÇ KİRALAMA VE FİLO YÖNETİMİ · TESLİM VE İADE EKSPERTİZ FORMU"
      />

      <TourTopHeader
        kicker="TESLİM VE İADE KONTROLLERİ"
        headline="Kilometre, Yakıt Seviyesi ve Karoser Hasar Ekspertiz Kaydı"
        subtitle="Çıkış ve dönüş ekspertiz karşılaştırması ile yakıt, kilometre ve depozito fark hesabı"
        pills={[
          { label: "Kilometre Kontrolü (79.780 km)", activeFrom: 0, activeTo: 108 },
          { label: "Yakıt Seviyesi (%85 · 7/8 Dilim)", activeFrom: 95, activeTo: 175 },
          { label: "Karoser Hasar & Fark Hesabı", activeFrom: 140, activeTo: 252 },
        ]}
      />

      <TourScreenViewport
        src={TOUR_SCREENS.filoTeslimIade}
        stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
        cameraKeyframes={[
          { at: 0, cx: 683, cy: 420, scale: 1.02 },
          // Focus on odometer (79780 km) & fuel level (%85)
          { at: 45, cx: 470, cy: 390, scale: 1.24 },
          // Focus on interactive bodywork damage regions & comparison panel
          { at: 135, cx: 620, cy: 485, scale: 1.18 },
          { at: 245, cx: 683, cy: 455, scale: 1.06 },
        ]}
        highlights={[
          {
            x: 132,
            y: 328,
            w: 326,
            h: 76,
            step: 1,
            label: "Sayaç Kilometresi (Km): 79.780 km",
            labelPosition: "top",
            from: 8,
            to: 242,
          },
          {
            x: 466,
            y: 328,
            w: 328,
            h: 76,
            step: 2,
            label: "Yakıt Seviyesi: %85 (7/8 Dilim)",
            labelPosition: "top",
            from: 85,
            to: 242,
          },
          {
            x: 132,
            y: 418,
            w: 658,
            h: 274,
            step: 3,
            label: "Karoser Hasar İşaretlemesi (Tampon · Kaput · Kapı · Çamurluk) ve Fotoğraflar",
            labelPosition: "bottom",
            from: 125,
            to: 242,
          },
          {
            x: 826,
            y: 300,
            w: 480,
            h: 420,
            step: 4,
            label: "Teslim vs İade Karşılaştırması: Km · Yakıt Farkı · Depozito Net İade Hesabı",
            labelPosition: "top",
            from: 155,
            to: 242,
          },
        ]}
      />

      <TourBottomStrip
        items={[
          { step: "1", label: "Çıkış & Dönüş Kilometre Kaydı", at: 8, activeUntil: 108 },
          { step: "2", label: "Yakıt Seviyesi Kontrolü (%85)", at: 109, activeUntil: 160 },
          { step: "3", label: "Karoser Hasar Şeması & Fotoğraf", at: 140, activeUntil: 200 },
          { step: "4", label: "Otomatik Fark & Depozito Hesabı", at: 175 },
        ]}
      />
    </AbsoluteFill>
  );
};
