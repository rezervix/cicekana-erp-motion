import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { ErpViewport } from "../ErpViewport";
import { BottomCalloutStrip, DarkStudioBackdropV5, SceneHeaderV5 } from "../MotionUI";
import { BRAND_V5, COPY_V5, FONT_UI, SCREEN_CLIPS_V5, SCREENS_V5, VIDEO_V5 } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const SPLIT_START = 162;

/**
 * Scene 3 (280 frames / 9.33s): Omnichannel Sipariş, Lojistik & E-Dönüşüm -> Stok Kartları
 * Truthfulness design:
 * - Displays real Omnichannel order screen (4 Kanal, ₺189.400, %99 SLA, TY-2026-88192 ALLOCATED)
 * - Then transitions to clean vertical comparison of real Order Allocation + real Stock Ledger
 * - Zero fake marketplace logos and zero fake decrementing stock animations
 */
export const Scene3Orders: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const splitP = spring({
    frame: frame - SPLIT_START,
    fps,
    config: { damping: 24, stiffness: 150, mass: 0.9 },
  });

  const singleOp = interpolate(frame, [SPLIT_START - 4, SPLIT_START + 10], [1, 0], CLAMP);
  const dualOp = interpolate(frame, [SPLIT_START - 2, SPLIT_START + 12], [0, 1], CLAMP);

  return (
    <AbsoluteFill>
      <DarkStudioBackdropV5 accent={BRAND_V5.azure} />

      <SceneHeaderV5
        badge={COPY_V5.scene3.badge}
        headline={COPY_V5.scene3.headline}
        sub={COPY_V5.scene3.sub}
        accent={BRAND_V5.azure}
      />

      {/* Part A: Full Omnichannel Sipariş & Lojistik Stage */}
      {frame < SPLIT_START + 14 && (
        <div
          style={{
            position: "absolute",
            top: 445,
            left: VIDEO_V5.safeSide,
            opacity: singleOp,
          }}
        >
          <ErpViewport
            src={SCREENS_V5.omnichannel}
            moduleTitle="Omnichannel Sipariş, Lojistik & E-Dönüşüm"
            statusTag="4 Kanal • 118 Sipariş/G"
            statusColor={BRAND_V5.cyan}
            accentColor={BRAND_V5.azure}
            clip={SCREEN_CLIPS_V5.omnichannelClean}
            width={VIDEO_V5.viewportW}
            height={770}
            enterDelay={2}
            keys={[
              { f: 0, r: { x: 78, y: 100, w: 1268, h: 594 } },
              { f: 42, r: { x: 84, y: 145, w: 920, h: 430 } },
              { f: 92, r: { x: 84, y: 155, w: 860, h: 385 } },
              { f: 132, r: { x: 84, y: 455, w: 980, h: 240 } },
              { f: SPLIT_START + 14, r: { x: 84, y: 455, w: 980, h: 240 } },
            ]}
            highlights={[
              {
                r: { x: 112, y: 184, w: 825, h: 116 },
                from: 34,
                to: 102,
                color: BRAND_V5.cyan,
                dimOutside: true,
              },
              {
                r: { x: 112, y: 552, w: 1205, h: 134 },
                from: 118,
                color: BRAND_V5.emeraldBright,
                dimOutside: true,
              },
            ]}
          />
        </div>
      )}

      {/* Part B: Clean Real-UI Vertical Connection (Order Allocation <-> Stock Card) */}
      {frame >= SPLIT_START - 4 && (
        <div
          style={{
            position: "absolute",
            top: 445,
            left: VIDEO_V5.safeSide,
            width: VIDEO_V5.viewportW,
            height: 770,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            opacity: dualOp,
            transform: `translateY(${interpolate(splitP, [0, 1], [18, 0], CLAMP)}px)`,
          }}
        >
          {/* Top Real Panel: Allocated Order Row (TY-2026-88192) */}
          <ErpViewport
            src={SCREENS_V5.omnichannel}
            moduleTitle="Sipariş Karşılama • TY-2026-88192"
            statusTag="ALLOCATED"
            statusColor={BRAND_V5.cyan}
            accentColor={BRAND_V5.azure}
            clip={SCREEN_CLIPS_V5.omnichannelOrder}
            width={VIDEO_V5.viewportW}
            height={362}
            enterDelay={SPLIT_START}
            subtlePerspective={false}
            keys={[
              { f: SPLIT_START, r: { x: 88, y: 546, w: 1074, h: 212 } },
              { f: 280, r: { x: 88, y: 546, w: 1074, h: 212 } },
            ]}
            highlights={[
              {
                r: { x: 412, y: 588, w: 98, h: 30 },
                from: SPLIT_START + 14,
                color: BRAND_V5.cyan,
              },
            ]}
          />

          {/* Clean System Link Badge */}
          <div
            style={{
              alignSelf: "center",
              display: "inline-flex",
              alignItems: "center",
              gap: 12,
              padding: "7px 22px",
              borderRadius: 999,
              background: "rgba(16, 185, 129, 0.14)",
              border: "1px solid rgba(16, 185, 129, 0.4)",
              fontFamily: FONT_UI,
              fontSize: 17,
              fontWeight: 700,
              color: BRAND_V5.emeraldBright,
            }}
          >
            <span>Sipariş Rezervasyonu &amp; Stok Kartı Bakiyesi Aynı ERP Çekirdeğinde</span>
          </div>

          {/* Bottom Real Panel: Real Inventory Ledger (Stok Kartları) */}
          <ErpViewport
            src={SCREENS_V5.stok}
            moduleTitle="Stok Kartları • Canlı Bakiye"
            statusTag="₺95.396 Canlı"
            statusColor={BRAND_V5.emeraldBright}
            accentColor={BRAND_V5.emerald}
            clip={SCREEN_CLIPS_V5.stok}
            width={VIDEO_V5.viewportW}
            height={362}
            enterDelay={SPLIT_START + 6}
            subtlePerspective={false}
            keys={[
              { f: SPLIT_START, r: { x: 76, y: 422, w: 1045, h: 248 } },
              { f: 280, r: { x: 76, y: 422, w: 1045, h: 248 } },
            ]}
            highlights={[
              {
                r: { x: 84, y: 472, w: 1012, h: 66 },
                from: SPLIT_START + 22,
                color: BRAND_V5.emeraldBright,
              },
            ]}
          />
        </div>
      )}

      {/* Bottom Verified Summary */}
      <BottomCalloutStrip startFrame={16} accent={BRAND_V5.azure} top={1245}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 16,
            fontFamily: FONT_UI,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: BRAND_V5.textMuted }}>SATIŞ KANALLARI</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: BRAND_V5.textPrimary, marginTop: 4 }}>
              4 Kanal <span style={{ fontSize: 16, fontWeight: 600, color: BRAND_V5.cyan }}>118 Sip/G</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: BRAND_V5.textMuted }}>GÜNLÜK CİRO</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: BRAND_V5.emeraldBright, marginTop: 4 }}>
              ₺189.400 <span style={{ fontSize: 16, fontWeight: 600 }}>Canlı</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 15, fontWeight: 700, color: BRAND_V5.textMuted }}>TESLİMAT SLA</div>
            <div style={{ fontSize: 28, fontWeight: 800, color: BRAND_V5.textPrimary, marginTop: 4 }}>
              %99 <span style={{ fontSize: 16, fontWeight: 600, color: BRAND_V5.textMuted }}>14 Yolda</span>
            </div>
          </div>
        </div>
      </BottomCalloutStrip>
    </AbsoluteFill>
  );
};

