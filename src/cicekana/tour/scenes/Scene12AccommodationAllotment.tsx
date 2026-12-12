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
 * SAHNE 12 — KONAKLAMA VE ACENTE ODA ALLOTMANI (296 frames | 349.65s - 359.13s | Global start: frame 10484)
 * Kullanılan Gerçek Ekran: Ekran Görüntüsü (256).png (Acenta Kontenjanı / Oda Blokajı)
 * Seslendirme Akışı (Local frame = Global frame - 10484):
 * - local  11..212 (349.85s..356.53s): "Konaklamalı tur organizasyonları gerçekleştiren işletmeler için otel tarafındaki acente kontenjanı ve oda blokajı kayıtları da"
 * - local 218..287 (356.78s..359.02s): "destekleyici yönetim araçları arasında yer alır."
 */
export const Scene12AccommodationAllotment: React.FC = () => {
  return (
    <AbsoluteFill>
      <TourWhiteBackdrop
        sceneNumber={12}
        moduleTag="KONAKLAMALI TURLAR · ACENTE ODA KONTENJANI VE BLOKAJ TAKİBİ"
      />

      <TourTopHeader
        kicker="KONAKLAMA VE ODA KONTENJANI (ALLOTMENT)"
        headline="Çok Günlük Turlar İçin Acente Oda Kontenjanı ve Release Takibi"
        subtitle="Tur operatörü oda blokajları, kullanılan/kalan oda-gece miktarları ve release süreleri"
        pills={[
          { label: "Acenta Kontenjanı (4 Blokaj)", activeFrom: 0, activeTo: 130 },
          { label: "Kullanılan / Kalan Oda-Gece", activeFrom: 110, activeTo: 215 },
          { label: "Release Süresi & Limit Takibi", activeFrom: 180, activeTo: 296 },
        ]}
      />

      <TourScreenViewport
        src={TOUR_SCREENS.acentaKontenjani}
        stageRect={{ left: 64, top: 184, width: 1792, height: 786 }}
        cameraKeyframes={[
          { at: 0, cx: 683, cy: 425, scale: 1.02 },
          { at: 85, cx: 480, cy: 470, scale: 1.2 },
          { at: 185, cx: 820, cy: 470, scale: 1.2 },
          { at: 288, cx: 683, cy: 465, scale: 1.06 },
        ]}
        highlights={[
          {
            x: 118,
            y: 372,
            w: 586,
            h: 172,
            step: 1,
            label:
              "Örnek Anadolu Keşif Turizm · 6 Oda · 162 / 360 Oda-Gece · Release: 7 Gün",
            labelPosition: "top",
            from: 10,
            to: 288,
          },
          {
            x: 718,
            y: 372,
            w: 586,
            h: 172,
            step: 2,
            label:
              "Örnek Ege Tatil & Incoming · Deluxe 4 Oda · 106 / 120 Oda-Gece (%88.3 NEAR_LIMIT)",
            labelPosition: "top",
            from: 95,
            to: 288,
          },
          {
            x: 118,
            y: 556,
            w: 1186,
            h: 172,
            step: 3,
            label:
              "Kurumsal Kongre & Kuzey Avrupa Aile Turları — Dönem, Kalan Oda-Gece ve Release Tarihi Kontrolü",
            labelPosition: "top",
            from: 175,
            to: 288,
          },
        ]}
      />

      <TourBottomStrip
        items={[
          { step: "1", label: "Tur Operatörü Oda Blokajı", at: 10, activeUntil: 120 },
          { step: "2", label: "Kullanılan & Kalan Oda-Gece Takibi", at: 110, activeUntil: 200 },
          { step: "3", label: "Release Süresi & Limit Uyarıları", at: 180 },
        ]}
      />
    </AbsoluteFill>
  );
};
