import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HrScreenSlice } from "../HrStage";
import { HrBackdrop, HrSceneHeader } from "../MotionTypography";
import { BRAND_HR, COPY_HR, FONT_UI, HR_RECTS, VIDEO_HR } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Scene 2 (296 frames / 9.87s | global 195..491): Tek Merkezden Yönetim
 * Synced to insankaynakları.mp3:
 * - local 13..122:  "Personel süreçlerini hâlâ dağınık yöntemlerle mi yönetiyorsunuz?"
 * - local 134..284: "Çiçekana ERP ile insan kaynakları operasyonlarınızı tek bir merkezde toplayın."
 *
 * Presents both real ERP screenshots in a clean, layered, high-legibility stack
 * (İnsan Kaynakları first, then Personel Talep Merkezi sliding into focus).
 */
export const Scene2CentralHub: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phase 2B starts around local 124 as narrator introduces "Çiçekana ERP ile..."
  const dualMix = interpolate(frame, [120, 158], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const screen1Enter = spring({
    frame: frame - 4,
    fps,
    config: { damping: 21, stiffness: 155, mass: 0.85 },
  });

  const screen2Enter = spring({
    frame: frame - 126,
    fps,
    config: { damping: 21, stiffness: 150, mass: 0.88 },
  });

  const connectorP = spring({
    frame: frame - 148,
    fps,
    config: { damping: 20, stiffness: 165 },
  });

  // Top screen lifts slightly upward and scales cleanly
  const top1 = interpolate(dualMix, [0, 1], [420, 384], CLAMP);
  const w1 = interpolate(dualMix, [0, 1], [964, 946], CLAMP);
  const h1 = Math.round(w1 * (HR_RECTS.ikWorkspaceClean.h / HR_RECTS.ikWorkspaceClean.w));

  const w2 = 946;
  const h2 = Math.round(
    w2 * (HR_RECTS.ptmWorkspaceCleanUpper.h / HR_RECTS.ptmWorkspaceCleanUpper.w)
  );

  return (
    <AbsoluteFill>
      <HrBackdrop accent={BRAND_HR.cyan} />

      <HrSceneHeader
        badge={COPY_HR.scene2.badge}
        headline={COPY_HR.scene2.headline}
        highlightWords={COPY_HR.scene2.highlightWords}
        sub={COPY_HR.scene2.sub}
        accent={BRAND_HR.cyan}
      />

      {/* Screen 1: İnsan Kaynakları & Yetenek Havuzu (PII masked, crisp readability) */}
      <div
        style={{
          position: "absolute",
          top: top1,
          left: VIDEO_HR.safeSide,
          width: w1,
          display: "flex",
          flexDirection: "column",
          gap: 8,
          opacity: interpolate(screen1Enter, [0, 0.35], [0, 1], CLAMP),
          transform: `translateY(${interpolate(
            screen1Enter,
            [0, 1],
            [28, 0],
            CLAMP
          )}px)`,
          zIndex: 12,
        }}
      >
        <div style={{ display: "flex", justifyContent: "flex-start" }}>
          <span
            style={{
              padding: "5px 14px",
              borderRadius: 999,
              background: "rgba(4, 11, 20, 0.90)",
              border: `1px solid ${BRAND_HR.cyan}77`,
              fontFamily: FONT_UI,
              fontSize: 13,
              fontWeight: 700,
              color: BRAND_HR.cyanBright,
              letterSpacing: 0.4,
            }}
          >
            01 • İnsan Kaynakları & Yetenek Havuzu
          </span>
        </div>
        <HrScreenSlice
          screen="ik"
          rect={HR_RECTS.ikWorkspaceClean}
          width={Math.round(w1)}
          height={h1}
          enterFrame={4}
          accentColor={BRAND_HR.cyan}
        />
      </div>

      {/* Glowing Cyan Connector Bridge between the two real ERP modules */}
      {frame >= 128 && (
        <div
          style={{
            position: "absolute",
            top: top1 + h1 + 40,
            left: VIDEO_HR.safeSide,
            width: w2,
            height: 40,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 14,
            opacity: interpolate(connectorP, [0, 0.4], [0, 1], CLAMP),
            zIndex: 18,
          }}
        >
          <div
            style={{
              flex: 1,
              height: 2,
              background: `linear-gradient(90deg, transparent, ${BRAND_HR.cyan})`,
              transformOrigin: "right center",
              transform: `scaleX(${connectorP})`,
            }}
          />
          <div
            style={{
              padding: "6px 18px",
              borderRadius: 999,
              background: "rgba(10, 29, 46, 0.94)",
              border: `1px solid ${BRAND_HR.cyan}`,
              boxShadow: `0 0 22px ${BRAND_HR.glow}`,
              fontFamily: FONT_UI,
              fontSize: 14,
              fontWeight: 800,
              letterSpacing: 0.7,
              color: BRAND_HR.cyanBright,
              whiteSpace: "nowrap",
            }}
          >
            TEK MERKEZLİ İK OPERASYONU
          </div>
          <div
            style={{
              flex: 1,
              height: 2,
              background: `linear-gradient(90deg, ${BRAND_HR.cyanVivid}, transparent)`,
              transformOrigin: "left center",
              transform: `scaleX(${connectorP})`,
            }}
          />
        </div>
      )}

      {/* Screen 2: Personel Talep Merkezi entering cleanly underneath */}
      {frame >= 122 && (
        <div
          style={{
            position: "absolute",
            top: top1 + h1 + 86,
            left: VIDEO_HR.safeSide,
            width: w2,
            display: "flex",
            flexDirection: "column",
            gap: 8,
            opacity: interpolate(screen2Enter, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(
              screen2Enter,
              [0, 1],
              [42, 0],
              CLAMP
            )}px)`,
            zIndex: 14,
          }}
        >
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <span
              style={{
                padding: "5px 14px",
                borderRadius: 999,
                background: "rgba(4, 11, 20, 0.90)",
                border: `1px solid ${BRAND_HR.cyanVivid}77`,
                fontFamily: FONT_UI,
                fontSize: 13,
                fontWeight: 700,
                color: BRAND_HR.cyanBright,
                letterSpacing: 0.4,
              }}
            >
              02 • Personel Talep Merkezi
            </span>
          </div>
          <HrScreenSlice
            screen="ptm"
            rect={HR_RECTS.ptmWorkspaceCleanUpper}
            width={w2}
            height={h2}
            enterFrame={126}
            accentColor={BRAND_HR.cyanVivid}
          />
        </div>
      )}

      {/* Early single-screen context pill before Screen 2 enters */}
      {frame < 138 && (
        <div
          style={{
            position: "absolute",
            top: 930,
            left: VIDEO_HR.safeSide,
            right: VIDEO_HR.safeRightLower,
            padding: "20px 24px",
            borderRadius: 20,
            background: "rgba(7, 22, 37, 0.90)",
            border: `1px solid ${BRAND_HR.cardBorder}`,
            boxShadow: `0 18px 46px rgba(0, 0, 0, 0.52)`,
            fontFamily: FONT_UI,
            opacity: interpolate(frame, [10, 24, 114, 134], [0, 1, 1, 0], CLAMP),
          }}
        >
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              letterSpacing: 0.9,
              color: BRAND_HR.cyanBright,
            }}
          >
            İK & YETENEK HAVUZU HAZIR
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              color: BRAND_HR.textPrimary,
              marginTop: 6,
            }}
          >
            Aday Takibi ve Personel Talepleri Tek Çatı Altında
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

