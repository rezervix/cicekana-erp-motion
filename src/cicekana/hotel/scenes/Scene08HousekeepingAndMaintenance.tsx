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
  HotelScreenViewport,
  HotelTopHeader,
  HotelWhiteBackdrop,
} from "../HotelUi";
import { HOTEL_SCREENS } from "../theme";

/**
 * SAHNE 8 — HOUSEKEEPING VE TEKNİK SERVİS (577 frames | 120.53s - 139.37s)
 * VO:
 * - local 7..148:   "Oda boşaldığında housekeeping görevini oluşturup ilgili personele atarsınız."
 * - local 157..344: "Kat görevlileri mobil ekrandan görevlerini takip eder, tamamlanan temizlik kat şefi denetimine iletilir."
 * - local 354..559: "Teknik arızaları oda kaydı üzerinden bildirerek gerekli durumlarda odayı servis dışı olarak işaretlersiniz."
 *
 * Quality Rules:
 * - No phone or tablet mockup: 260.png is shown as a clean, wide UI panel on the white background.
 * - Both 255.png and 260.png have their empty room rows & DAILY_CLEANING spliced out in HotelScreenViewport,
 *   showing Oda 105, Oda 106, and Oda 107 directly.
 */
export const Scene08HousekeepingAndMaintenance: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..153): 255.png Task creation & Oda 105-107 assignment
  // Phase 2 (153..353): 260.png Mobile Housekeeping UI panel (device-free) + supervisor inspection
  // Phase 3 (353..577): 255.png Technical fault & Out-of-Order toggle
  const mobileP = spring({
    frame: frame - 150,
    fps,
    config: { damping: 24, stiffness: 155, mass: 0.9 },
  });
  const techP = spring({
    frame: frame - 350,
    fps,
    config: { damping: 24, stiffness: 155, mass: 0.9 },
  });

  const isMobilePhase = frame >= 153 && frame < 353;
  const isTechPhase = frame >= 353;

  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={8}
        moduleTag="OTEL PMS · HOUSEKEEPING, KAT ŞEFİ DENETİMİ VE TEKNİK SERVİS"
      />

      <HotelTopHeader
        kicker="HOUSEKEEPING YÖNETİMİ"
        headline={
          isTechPhase
            ? "Teknik Arıza ve Servis Dışı Oda Takibi"
            : isMobilePhase
              ? "Mobil Görev Takibi ve Kat Şefi Denetimi"
              : "Housekeeping Yönetimi ve Personel Görevlendirme"
        }
        pills={[
          { label: "Housekeeping Yönetimi", activeFrom: 0, activeTo: 577 },
          { label: "Personel Görevlendirme", activeFrom: 0, activeTo: 153 },
          { label: "Kat Şefi Denetimi", activeFrom: 153, activeTo: 353 },
          {
            label: "Teknik Arıza ve Servis Dışı Oda Takibi",
            activeFrom: 353,
            activeTo: 577,
          },
        ]}
      />

      {/* Phase 1 (0..165): 255.png — Task Creation & Oda 105–107 Assignment */}
      {frame < 166 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [150, 165], [1, 0], CLAMP),
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsHousekeeping}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 380, scale: 1.02 },
              { at: 55, cx: 470, cy: 390, scale: 1.2 },
              { at: 150, cx: 520, cy: 455, scale: 1.16 },
            ]}
            highlights={[
              {
                x: 84,
                y: 266,
                w: 596,
                h: 142,
                label: "Temizlik Görevi Aç & Personele Ata (Ayşe Demir)",
                labelPosition: "top",
                from: 12,
                to: 150,
              },
              {
                x: 84,
                y: 462,
                w: 1218,
                h: 174,
                label: "Oda 105 · Oda 106 · Oda 107 Görev ve Denetim Kayıtları",
                labelPosition: "bottom",
                from: 55,
                to: 150,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 2 (150..366): 260.png — Clean Device-Free Mobile Task Panel & Supervisor Inspection */}
      {frame >= 148 && frame < 368 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(mobileP, [0, 0.4], [0, 1], CLAMP) *
              interpolate(frame, [350, 366], [1, 0], CLAMP),
            transform: `translateX(${interpolate(mobileP, [0, 1], [32, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.hkMobile}
            cameraKeyframes={[
              { at: 150, cx: 710, cy: 365, scale: 1.12 },
              { at: 240, cx: 710, cy: 430, scale: 1.24 },
              { at: 350, cx: 710, cy: 430, scale: 1.22 },
            ]}
            highlights={[
              {
                x: 325,
                y: 108,
                w: 775,
                h: 154,
                label: "Kat Hizmetleri Mobil Görev Ekranı (Bekleyen · İşlemde · Tamamlandı)",
                labelPosition: "top",
                from: 158,
                to: 222,
              },
              {
                x: 325,
                y: 276,
                w: 775,
                h: 112,
                label: "Oda 105 · 1. Kat · Çıkış Sonrası Oda Temizliği (HK-105-001)",
                labelPosition: "top",
                from: 215,
                to: 348,
              },
              {
                x: 328,
                y: 402,
                w: 770,
                h: 236,
                label: "Oda 105–107 Tamamlanan Temizlik → Kat Şefi Denetim Onayı",
                labelPosition: "bottom",
                from: 255,
                to: 348,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 3 (350..577): 255.png — Technical Fault Reporting & Out-of-Order (Servis Dışı) */}
      {frame >= 348 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(techP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateX(${interpolate(techP, [0, 1], [-28, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsHousekeeping}
            cameraKeyframes={[
              { at: 350, cx: 683, cy: 380, scale: 1.05 },
              { at: 410, cx: 880, cy: 355, scale: 1.32 },
              { at: 530, cx: 880, cy: 355, scale: 1.32 },
              { at: 575, cx: 683, cy: 390, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 708,
                y: 266,
                w: 596,
                h: 142,
                label: "Teknik Arıza / Bakım Kaydı Bildir (Klima / HVAC)",
                labelPosition: "top",
                from: 365,
                to: 570,
              },
              {
                x: 726,
                y: 356,
                w: 562,
                h: 42,
                label: "Odayı Servis Dışı (OUT_OF_ORDER) Olarak İşaretle",
                labelPosition: "bottom",
                from: 420,
                to: 570,
              },
            ]}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
