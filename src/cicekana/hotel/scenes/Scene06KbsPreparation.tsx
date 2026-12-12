import React from "react";
import { AbsoluteFill } from "remotion";
import {
  HotelScreenViewport,
  HotelTopHeader,
  HotelWhiteBackdrop,
} from "../HotelUi";
import { HOTEL_SCREENS } from "../theme";

/**
 * SAHNE 6 — KBS HAZIRLIK (475 frames | 85.03s - 100.47s)
 * VO:
 * - local 6..222:   "KBS hazırlık ekranı, check-in kayıtlarındaki eksik kimlik veya pasaport bilgilerini kontrol etmenize yardımcı olur."
 * - local 233..457: "Bildirim öncesi kullanabileceğiniz XML, CSV ve JSON dışa aktarma dosyalarını buradan hazırlarsınız."
 *
 * Strict Honesty Compliance: Shows only validation and XML/CSV/JSON export package preparation
 * (does NOT claim or animate live EGM/Jandarma connection).
 */
export const Scene06KbsPreparation: React.FC = () => {
  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={6}
        moduleTag="OTEL PMS · KBS KİMLİK BİLDİRİMİ HAZIRLIK VE DOĞRULAMA"
      />

      <HotelTopHeader
        kicker="KBS BİLDİRİM HAZIRLIĞI"
        headline="Eksik Veri Kontrolü ve XML · CSV · JSON Dışa Aktarma"
        pills={[
          { label: "KBS Bildirim Hazırlığı", activeFrom: 0, activeTo: 475 },
          { label: "Eksik Veri Kontrolü", activeFrom: 0, activeTo: 230 },
          { label: "XML · CSV · JSON Dışa Aktarma", activeFrom: 225, activeTo: 475 },
        ]}
      />

      <HotelScreenViewport
        src={HOTEL_SCREENS.pmsKbs}
        cameraKeyframes={[
          { at: 0, cx: 683, cy: 400, scale: 1.02 },
          { at: 75, cx: 580, cy: 565, scale: 1.24 },
          { at: 205, cx: 580, cy: 565, scale: 1.24 },
          { at: 270, cx: 940, cy: 320, scale: 1.32 },
          { at: 410, cx: 940, cy: 320, scale: 1.32 },
          { at: 470, cx: 683, cy: 420, scale: 1.06 },
        ]}
        highlights={[
          {
            x: 116,
            y: 552,
            w: 1176,
            h: 52,
            label: "Oda 104 · Eksik Kimlik / Pasaport Verisi Tespiti",
            labelPosition: "top",
            from: 35,
            to: 235,
          },
          {
            x: 916,
            y: 282,
            w: 150,
            h: 42,
            label: "1. XML Şablon İndir",
            labelPosition: "bottom",
            from: 245,
            to: 465,
          },
          {
            x: 1070,
            y: 282,
            w: 104,
            h: 42,
            label: "2. CSV İndir",
            labelPosition: "bottom",
            from: 295,
            to: 465,
          },
          {
            x: 1178,
            y: 282,
            w: 116,
            h: 42,
            label: "3. JSON Paket",
            labelPosition: "bottom",
            from: 345,
            to: 465,
          },
        ]}
      />
    </AbsoluteFill>
  );
};
