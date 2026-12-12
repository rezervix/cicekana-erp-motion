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
 * SAHNE 5 — ODA TİPLERİ, TARİFELER VE ACENTA KONTENJANI (555 frames | 66.93s - 85.03s)
 * VO:
 * - local 7..302:   "Oda tiplerinizi ve sezon tarifelerinizi; oda, oda kahvaltı, yarım pansiyon, tam pansiyon veya her şey dahil seçeneklerine göre düzenlersiniz."
 * - local 314..537: "Acenta kontenjanlarında kullanılan ve kalan oda gece miktarını, limit uyarılarını ve release tarihlerini izlersiniz."
 */
export const Scene05RoomTypesAndAllotment: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Switch from 258.png (Room Types & Board Tariffs) to 256.png (Agency Allotment) at local frame 306
  const allotmentP = spring({
    frame: frame - 304,
    fps,
    config: { damping: 24, stiffness: 155, mass: 0.9 },
  });

  const isAllotment = frame >= 308;

  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={5}
        moduleTag="OTEL PMS · ODA TİPLERİ, SEZON TARİFELERİ VE ACENTA KONTENJANI"
      />

      <HotelTopHeader
        kicker="FİYATLANDIRMA VE KONTENJAN YÖNETİMİ"
        headline={
          isAllotment
            ? "Acenta Kontenjan Takibi: Kullanılan · Kalan · Release"
            : "Sezon ve Oda Tipine Göre Tarife Yönetimi"
        }
        pills={[
          {
            label: "Sezon ve Oda Tipine Göre Tarife Yönetimi",
            activeFrom: 0,
            activeTo: 307,
          },
          { label: "Acenta Kontenjan Takibi", activeFrom: 304, activeTo: 555 },
          { label: "Kullanılan · Kalan · Release", activeFrom: 345, activeTo: 555 },
        ]}
      />

      {/* Phase 1 (0..320): Ekran Görüntüsü (258).png — Room Types & RO/BB/HB/FB/AI Tariff Table */}
      {frame < 322 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [304, 320], [1, 0], CLAMP),
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsRoomTypes}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 335, scale: 1.05 },
              { at: 105, cx: 683, cy: 525, scale: 1.18 },
              { at: 240, cx: 740, cy: 565, scale: 1.24 },
              { at: 304, cx: 683, cy: 480, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 84,
                y: 180,
                w: 1218,
                h: 266,
                label: "Oda Tipleri (Standart · Deluxe · Aile · Süit · Engelsiz)",
                labelPosition: "top",
                from: 12,
                to: 125,
              },
              {
                x: 84,
                y: 472,
                w: 1218,
                h: 290,
                label: "Sezon × Oda Tipi × Pansiyon Tarifeleri (RO · BB · HB · FB · AI)",
                labelPosition: "top",
                from: 95,
                to: 302,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 2 (304..555): Ekran Görüntüsü (256).png — Agency Allotment, Near-Limit & Release */}
      {frame >= 302 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(allotmentP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateX(${interpolate(allotmentP, [0, 1], [36, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.pmsAllotment}
            cameraKeyframes={[
              { at: 304, cx: 683, cy: 430, scale: 1.02 },
              { at: 390, cx: 820, cy: 470, scale: 1.22 },
              { at: 475, cx: 480, cy: 545, scale: 1.22 },
              { at: 545, cx: 683, cy: 485, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 718,
                y: 372,
                w: 586,
                h: 172,
                label: "Limite Yaklaşan Kontenjan · NEAR_LIMIT (%88.3) · Release Takibi",
                labelPosition: "top",
                from: 330,
                to: 548,
              },
              {
                x: 118,
                y: 556,
                w: 586,
                h: 172,
                label: "Kullanılan / Kalan Oda-Gece & Release Tarihi (NEAR_LIMIT %85)",
                labelPosition: "top",
                from: 415,
                to: 548,
              },
            ]}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
