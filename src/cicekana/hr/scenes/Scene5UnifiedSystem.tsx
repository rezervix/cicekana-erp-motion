import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HrStage } from "../HrStage";
import { HrBackdrop, HrSceneHeader } from "../MotionTypography";
import { BRAND_HR, COPY_HR, FONT_UI, HR_RECTS, VIDEO_HR } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Scene 5 (193 frames / 6.43s | global 1213..1406): Birleşik Yönetim
 * Synced to insankaynakları.mp3:
 * - local 11..181: "Aday sürecinden personel taleplerine kadar işletmenizde düzenli ve profesyonel bir yapı kurun."
 *
 * Visual approach:
 * - Brings both real ERP screens together in a balanced vertical composition
 *   linked by a thin glowing cyan connection line.
 * - Executes a graceful pull-back camera motion from close detail to full
 *   dual-screen readability.
 */
export const Scene5UnifiedSystem: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardWidth = 946;
  const cardHeight = 428;

  const badgeP = spring({
    frame: frame - 32,
    fps,
    config: { damping: 20, stiffness: 165 },
  });

  const lineDraw = interpolate(frame, [16, 74], [0, 1], CLAMP);

  return (
    <AbsoluteFill>
      <HrBackdrop accent={BRAND_HR.cyan} />

      <HrSceneHeader
        badge={COPY_HR.scene5.badge}
        headline={COPY_HR.scene5.headline}
        highlightWords={COPY_HR.scene5.highlightWords}
        sub={COPY_HR.scene5.sub}
        accent={BRAND_HR.cyan}
      />

      {/* Top Real Screen: İnsan Kaynakları (Pull-back from detail to full clean view) */}
      <div
        style={{
          position: "absolute",
          top: 392,
          left: VIDEO_HR.safeSide,
          display: "flex",
          flexDirection: "column",
          gap: 8,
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
            }}
          >
            İnsan Kaynakları & Yetenek Havuzu
          </span>
        </div>
        <HrStage
          screen="ik"
          clip={HR_RECTS.ikWorkspaceClean}
          width={cardWidth}
          height={cardHeight}
          enterDelay={2}
          fullBleed={false}
          accentColor={BRAND_HR.cyan}
          keys={[
            { f: 0, r: { x: 260, y: 180, w: 880, h: 412 } },
            { f: 94, r: HR_RECTS.ikWorkspaceClean },
            { f: 193, r: HR_RECTS.ikWorkspaceClean },
          ]}
          highlights={[
            { r: HR_RECTS.ikKpiRow, from: 28, to: 88, color: BRAND_HR.cyanBright },
            { r: HR_RECTS.ikKanbanAll, from: 92, color: BRAND_HR.cyan },
          ]}
        />
      </div>

      {/* Central Thin Cyan Connection Line & Unified Badge */}
      <div
        style={{
          position: "absolute",
          top: 862,
          left: VIDEO_HR.safeSide,
          width: cardWidth,
          height: 58,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 22,
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 2.5,
            height: 58,
            background: `linear-gradient(180deg, ${BRAND_HR.cyan}, ${BRAND_HR.cyanVivid})`,
            boxShadow: `0 0 14px ${BRAND_HR.cyan}`,
            transformOrigin: "center",
            transform: `scaleY(${lineDraw})`,
          }}
        />
        <div
          style={{
            padding: "7px 20px",
            borderRadius: 999,
            background: "rgba(4, 11, 20, 0.95)",
            border: `1px solid ${BRAND_HR.cyanBright}`,
            boxShadow: `0 0 24px ${BRAND_HR.glow}`,
            fontFamily: FONT_UI,
            fontSize: 14,
            fontWeight: 800,
            letterSpacing: 0.9,
            color: BRAND_HR.textPrimary,
            opacity: interpolate(badgeP, [0, 0.4], [0, 1], CLAMP),
            transform: `scale(${interpolate(badgeP, [0, 1], [0.9, 1], CLAMP)})`,
          }}
        >
          TEK SİSTEM • TAM KONTROL
        </div>
      </div>

      {/* Bottom Real Screen: Personel Talep Merkezi (Pull-back from KPIs/table to full clean view) */}
      <div
        style={{
          position: "absolute",
          top: 926,
          left: VIDEO_HR.safeSide,
          display: "flex",
          flexDirection: "column",
          gap: 8,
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
            }}
          >
            Personel Talep Merkezi
          </span>
        </div>
        <HrStage
          screen="ptm"
          clip={HR_RECTS.ptmWorkspaceCleanUpper}
          width={cardWidth}
          height={cardHeight}
          enterDelay={10}
          fullBleed={false}
          accentColor={BRAND_HR.cyanVivid}
          keys={[
            { f: 0, r: { x: 180, y: 180, w: 880, h: 412 } },
            { f: 98, r: HR_RECTS.ptmWorkspaceCleanUpper },
            { f: 193, r: HR_RECTS.ptmWorkspaceCleanUpper },
          ]}
          highlights={[
            { r: HR_RECTS.ptmKpiRow, from: 48, to: 108, color: BRAND_HR.cyanVivid },
            {
              r: { x: 96, y: 346, w: 1248, h: 344 },
              from: 110,
              color: BRAND_HR.cyan,
            },
          ]}
        />
      </div>
    </AbsoluteFill>
  );
};

