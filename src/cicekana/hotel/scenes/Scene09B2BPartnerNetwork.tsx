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
 * SAHNE 9 — B2B PARTNER AĞI (496 frames | 139.37s - 155.50s)
 * VO:
 * - local 6..291:   "B2B partner ağı ile onaylı iş ortaklarınızın transfer, şoförlü araç, rehberlik ve ortak oda kontenjanı gibi hizmetlerini görüntülersiniz."
 * - local 300..478: "Partner işlemlerine ilişkin komisyon ve cari kayıtlarını da aynı yapı içinde takip edebilirsiniz."
 */
export const Scene09B2BPartnerNetwork: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 1 (0..100): 263.png B2B Partner Network Overview entry
  // Phase 2 (100..385): 264.png Partner Resource Pool (VIP Transfer, Chauffeur, Guide, Room Allotment & Commissions)
  // Phase 3 (385..496): 263.png Commission & Mutual Ledger (Komisyon & Mutabakat / Karşılıklı Cari)
  const poolP = spring({
    frame: frame - 96,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });
  const ledgerP = spring({
    frame: frame - 384,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });

  return (
    <AbsoluteFill>
      <HotelWhiteBackdrop
        sceneNumber={9}
        moduleTag="TURİZM EKOSİSTEMİ · B2B PARTNER AĞI VE ORTAK KAYNAK HAVUZU"
      />

      <HotelTopHeader
        kicker="B2B PARTNER AĞI"
        headline="VIP Transfer · Rehber · Ortak Kontenjan ve Komisyon Takibi"
        pills={[
          { label: "B2B Partner Ağı", activeFrom: 0, activeTo: 496 },
          {
            label: "VIP Transfer · Rehber · Ortak Kontenjan",
            activeFrom: 96,
            activeTo: 385,
          },
          {
            label: "Partner İşlemleri ve Komisyon Takibi",
            activeFrom: 298,
            activeTo: 496,
          },
        ]}
      />

      {/* Phase 1 (0..112): 263.png — B2B Partner Network Overview */}
      {frame < 114 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(frame, [96, 112], [1, 0], CLAMP),
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.b2bOverview}
            cameraKeyframes={[
              { at: 0, cx: 683, cy: 360, scale: 1.0 },
              { at: 96, cx: 683, cy: 350, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 84,
                y: 318,
                w: 1218,
                h: 108,
                label: "Onaylı Partnerler · Ortak Kaynak Havuzu · Çapraz Rezervasyon",
                labelPosition: "top",
                from: 12,
                to: 95,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 2 (96..398): 264.png — Approved Partner Resource Pool Cards */}
      {frame >= 94 && frame < 400 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity:
              interpolate(poolP, [0, 0.35], [0, 1], CLAMP) *
              interpolate(frame, [384, 398], [1, 0], CLAMP),
            transform: `translateY(${interpolate(poolP, [0, 1], [28, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.b2bPool}
            cameraKeyframes={[
              { at: 96, cx: 683, cy: 420, scale: 1.02 },
              { at: 145, cx: 860, cy: 360, scale: 1.18 },
              { at: 215, cx: 520, cy: 560, scale: 1.18 },
              { at: 285, cx: 760, cy: 560, scale: 1.18 },
              { at: 380, cx: 683, cy: 445, scale: 1.06 },
            ]}
            highlights={[
              {
                x: 914,
                y: 162,
                w: 382,
                h: 268,
                label: "İstanbul Havalimanı ↔ Şehir VIP Transfer (Komisyon %10)",
                labelPosition: "top",
                from: 106,
                to: 380,
              },
              {
                x: 118,
                y: 446,
                w: 382,
                h: 256,
                label: "Şoförlü Araç & Profesyonel Sürücü (Komisyon %10)",
                labelPosition: "top",
                from: 155,
                to: 380,
              },
              {
                x: 914,
                y: 446,
                w: 382,
                h: 256,
                label: "Kokartlı Rehber Hizmeti (Komisyon %15)",
                labelPosition: "top",
                from: 198,
                to: 380,
              },
              {
                x: 516,
                y: 446,
                w: 382,
                h: 256,
                label: "Ortak Oda & Acenta Kontenjanı (Komisyon %10)",
                labelPosition: "top",
                from: 240,
                to: 380,
              },
            ]}
          />
        </div>
      )}

      {/* Phase 3 (384..496): 263.png — Partner Commission & Mutual Cari Records */}
      {frame >= 382 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: interpolate(ledgerP, [0, 0.35], [0, 1], CLAMP),
            transform: `translateX(${interpolate(ledgerP, [0, 1], [-24, 0], CLAMP)}px)`,
          }}
        >
          <HotelScreenViewport
            src={HOTEL_SCREENS.b2bOverview}
            cameraKeyframes={[
              { at: 384, cx: 740, cy: 380, scale: 1.2 },
              { at: 490, cx: 683, cy: 380, scale: 1.08 },
            ]}
            highlights={[
              {
                x: 572,
                y: 318,
                w: 476,
                h: 108,
                label: "Çapraz Rezervasyon ve Açık Alacak / Borç Takibi",
                labelPosition: "top",
                from: 394,
                to: 490,
              },
              {
                x: 574,
                y: 440,
                w: 398,
                h: 44,
                label: "Komisyon & Mutabakat · Karşılıklı Cari",
                labelPosition: "bottom",
                from: 412,
                to: 490,
              },
            ]}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};
