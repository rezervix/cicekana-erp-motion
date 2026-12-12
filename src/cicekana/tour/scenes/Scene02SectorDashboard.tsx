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
 * SAHNE 02 — SEKTÖREL YÖNETİM PANOSU (744 frames | 38.48s - 62.90s | Global start: frame 1149)
 * Seslendirme Akışı (Local frame = Global frame - 1149):
 * - local  14..114 (38.75s..42.10s): "Öncelikle turizm ve ağırlama yönetim panosuyla başlayalım."
 * - local 125..279 (42.47s..47.59s): "Bu panel, işletmenizin farklı operasyonlarını tek bir merkezden görüntülemenizi sağlar."
 * - local 291..331 (48.01s..49.32s): "Yaklaşan turlarınızı,"
 * - local 337..377 (49.54s..50.85s): "kayıtlı yolcularınızı,"
 * - local 383..548 (51.08s..56.58s): "araç kiralama operasyonlarınızı ve iş ortaklarınızı aynı ekranda takip edebilirsiniz."
 * - local 557..731 (56.88s..62.65s): "Böylece şirketinizin genel durumunu görmek için farklı modüller arasında dolaşmanıza gerek kalmaz."
 */
export const Scene02SectorDashboard: React.FC = () => {
  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={2}
        moduleTag="TURİZM VE AĞIRLAMA SEKTÖREL YÖNETİM PANOSU"
      />

      <TourTopHeader
        kicker="KONSOLİDE SEKTÖREL YÖNETİM"
        headline="Turizm & Ağırlama Sektörel Yönetim Panosu"
        subtitle="Yaklaşan turlar, kayıtlı yolcular, kiralama filosu ve B2B iş ortakları tek ekranda"
        pills={[
          { label: "Konsolide Görünüm", activeFrom: 0, activeTo: 290 },
          { label: "8 Yaklaşan Tur · 169 Yolcu", activeFrom: 291, activeTo: 420 },
          { label: "Rent-a-Car & B2B Partner", activeFrom: 383, activeTo: 744 },
        ]}
      />

      <TourScreenViewport
        src={TOUR_SCREENS.turizmPano}
        stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
        cameraKeyframes={[
          { at: 0, cx: 683, cy: 365, scale: 1.0 },
          { at: 120, cx: 683, cy: 345, scale: 1.08 },
          { at: 285, cx: 860, cy: 355, scale: 1.24 },
          { at: 380, cx: 860, cy: 355, scale: 1.24 },
          { at: 440, cx: 560, cy: 355, scale: 1.16 },
          { at: 525, cx: 920, cy: 355, scale: 1.18 },
          { at: 610, cx: 683, cy: 430, scale: 1.05 },
          { at: 740, cx: 683, cy: 380, scale: 1.02 },
        ]}
        highlights={[
          {
            x: 118,
            y: 138,
            w: 880,
            h: 88,
            label: "Turizm & Ağırlama Sektörel Yönetim Panosu · Konsolide Görünüm",
            labelPosition: "bottom",
            from: 14,
            to: 285,
          },
          {
            x: 722,
            y: 248,
            w: 282,
            h: 224,
            step: 1,
            label: "Tur Operasyonları: 8 Yaklaşan Tur · 169 Kayıtlı Yolcu · %28 Ortalama Kâr Marjı",
            labelPosition: "top",
            from: 290,
            to: 550,
          },
          {
            x: 118,
            y: 248,
            w: 282,
            h: 224,
            step: 2,
            label: "Rent-a-Car Operasyonu: 8 Aktif Kiralama · 27 Müsait Araç",
            labelPosition: "top",
            from: 383,
            to: 550,
          },
          {
            x: 1024,
            y: 248,
            w: 282,
            h: 224,
            step: 3,
            label: "B2B Partner Ekosistemi: 6 Onaylı Partner · 3 Aktif Çapraz Rezervasyon",
            labelPosition: "top",
            from: 455,
            to: 555,
          },
          {
            x: 118,
            y: 492,
            w: 1188,
            h: 148,
            label: "Entegre Sektörel Modül Kısayolları — Farklı Modüller Arasında Dolaşmadan Tek Merkez",
            labelPosition: "top",
            from: 557,
            to: 735,
          },
        ]}
      />

      <TourBottomStrip
        items={[
          { step: "1", label: "Tek Merkezden Konsolide Görünüm", at: 14, activeUntil: 290 },
          { step: "2", label: "Yaklaşan Turlar (8) & Kayıtlı Yolcular (169)", at: 291, activeUntil: 382 },
          { step: "3", label: "Araç Kiralama Operasyonları (27 Müsait Araç)", at: 383, activeUntil: 454 },
          { step: "4", label: "B2B İş Ortakları & Cari Mutabakat", at: 455 },
        ]}
      />
    </AbsoluteFill>
  );
};
