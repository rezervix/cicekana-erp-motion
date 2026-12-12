import React from "react";
import { AbsoluteFill } from "remotion";
import {
  HotelScreenViewport,
  HotelTopHeader,
  HotelWhiteBackdrop,
} from "../HotelUi";
import { HOTEL_SCREENS } from "../theme";

/**
 * SAHNE 7 — SPLIT FOLIO VE MİNİBAR (614 frames | 100.47s - 120.53s)
 * VO:
 * - local 6..294:   "Konaklama sürecinde bölünmüş folyo yapısıyla ana misafir hesabını, kişisel ekstraları ve acenta ya da şirket hesabını ayrı takip edersiniz."
 * - local 306..434: "Minibar tüketimlerini stok bağlantılı olarak oda hesabına eklersiniz."
 * - local 444..596: "Böylece ana hesap, kişisel ekstralar ve şirket hesabı birbirinden ayrılır."
 *
 * Quality Rule: Bottom NaN ₺ row (y > 724) is masked AND excluded via maxSafeY=720.
 */
export const Scene07SplitFolioAndMinibar: React.FC = () => {
  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={7}
        moduleTag="OTEL PMS · BÖLÜNMÜŞ ODA HESABI (SPLIT FOLIO) VE STOK BAĞLANTILI MİNİBAR"
      />

      <HotelTopHeader
        kicker="ODA HESABI VE MİNİBAR YÖNETİMİ"
        headline="Bölünmüş Oda Hesabı: Misafir · Ekstra · Acenta/Şirket"
        pills={[
          { label: "Bölünmüş Oda Hesabı", activeFrom: 0, activeTo: 614 },
          { label: "Misafir · Ekstra · Acenta/Şirket", activeFrom: 0, activeTo: 300 },
          { label: "Stok Bağlantılı Minibar", activeFrom: 298, activeTo: 614 },
        ]}
      />

      <HotelScreenViewport
        src={HOTEL_SCREENS.pmsFolio}
        maxSafeY={720}
        cameraKeyframes={[
          { at: 0, cx: 683, cy: 360, scale: 1.02 },
          { at: 65, cx: 450, cy: 325, scale: 1.2 },
          { at: 155, cx: 683, cy: 325, scale: 1.2 },
          { at: 235, cx: 920, cy: 325, scale: 1.2 },
          { at: 320, cx: 683, cy: 485, scale: 1.22 },
          { at: 440, cx: 683, cy: 485, scale: 1.22 },
          { at: 505, cx: 683, cy: 425, scale: 1.08 },
          { at: 610, cx: 683, cy: 425, scale: 1.08 },
        ]}
        highlights={[
          {
            x: 118,
            y: 262,
            w: 382,
            h: 114,
            label: "Folio A — Ana Misafir Hesabı (9.085 ₺)",
            labelPosition: "top",
            from: 18,
            to: 295,
          },
          {
            x: 516,
            y: 262,
            w: 382,
            h: 114,
            label: "Folio B — Bölünmüş Kişisel Ekstra Hesap (1.850 ₺)",
            labelPosition: "top",
            from: 115,
            to: 295,
          },
          {
            x: 914,
            y: 262,
            w: 382,
            h: 114,
            label: "Folio C — Acenta / Şirket Hesabı",
            labelPosition: "top",
            from: 195,
            to: 295,
          },
          {
            x: 84,
            y: 396,
            w: 1222,
            h: 102,
            label: "Stok Bağlantılı Minibar Ürünü → Oda Hesabına Ekle",
            labelPosition: "top",
            from: 304,
            to: 445,
          },
          {
            x: 84,
            y: 514,
            w: 1222,
            h: 204,
            label: "Ana Hesap (A_ANA_HESAP) ve Kişisel Ekstra (B_EKSTRA_BOLUNMUS) Ayrımı",
            labelPosition: "top",
            from: 448,
            to: 605,
          },
        ]}
      />
    </AbsoluteFill>
  );
};
