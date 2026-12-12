import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { ErpViewport } from "../ErpViewport";
import { BottomCalloutStrip, DarkStudioBackdropV5, SceneHeaderV5 } from "../MotionUI";
import { BRAND_V5, COPY_V5, FONT_UI, SCREEN_CLIPS_V5, SCREENS_V5, VIDEO_V5 } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

// Exact card rectangles verified against Depo Yönetim Sistemi (WMS).png (1366x768)
const WMS_STEPS = [
  { x: 118, label: "1. Mal Kabul" },
  { x: 362, label: "2. Kalite Kontrol" },
  { x: 606, label: "3. Rafa Yerleştirme" },
  { x: 849, label: "4. Sipariş Toplama" },
  { x: 1093, label: "5. Paket & Sevkiyat" },
] as const;

const STEP_START = 16;
const STEP_DUR = 19;

/**
 * Scene 4A (119 frames / 3.97s): Depo Yönetim Sistemi (WMS)
 * Smoothly traverses all 5 real workflow steps directly inside the WMS screen.
 */
export const Scene4Wms: React.FC = () => {
  const frame = useCurrentFrame();
  const activeIdx = Math.max(0, Math.min(4, Math.floor((frame - STEP_START) / STEP_DUR)));

  return (
    <AbsoluteFill>
      <DarkStudioBackdropV5 accent={BRAND_V5.emerald} />

      <SceneHeaderV5
        badge={COPY_V5.scene4a.badge}
        headline={COPY_V5.scene4a.headline}
        accent={BRAND_V5.emerald}
      />

      <div style={{ position: "absolute", top: 410, left: VIDEO_V5.safeSide }}>
        <ErpViewport
          src={SCREENS_V5.wms}
          moduleTitle="Depo Yönetim Sistemi (WMS)"
          statusTag="Raf Doluluk %71 (8/8)"
          statusColor={BRAND_V5.emeraldBright}
          accentColor={BRAND_V5.emerald}
          clip={SCREEN_CLIPS_V5.wms}
          width={VIDEO_V5.viewportW}
          height={775}
          enterDelay={1}
          keys={[
            { f: 0, r: { x: 78, y: 102, w: 1264, h: 590 } },
            { f: 22, r: { x: 104, y: 380, w: 710, h: 312 } },
            { f: 64, r: { x: 370, y: 380, w: 710, h: 312 } },
            { f: 102, r: { x: 635, y: 380, w: 710, h: 312 } },
            { f: 119, r: { x: 635, y: 380, w: 710, h: 312 } },
          ]}
          highlights={WMS_STEPS.map((s, idx) => ({
            r: { x: s.x, y: 492, w: 232, h: 112 },
            from: STEP_START + idx * STEP_DUR,
            to: idx === 4 ? undefined : STEP_START + (idx + 1) * STEP_DUR,
            color: BRAND_V5.emeraldBright,
            dimOutside: true,
          }))}
        />
      </div>

      {/* Clean 5-Step Sequential WMS Timeline using EXACT ERP labels */}
      <BottomCalloutStrip startFrame={6} accent={BRAND_V5.emerald} top={1215}>
        <div style={{ fontFamily: FONT_UI }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <span style={{ fontSize: 16, fontWeight: 700, letterSpacing: 0.8, color: BRAND_V5.textMuted }}>
              CANLI WMS İŞ AKIŞI
            </span>
            <span style={{ fontSize: 18, fontWeight: 700, color: BRAND_V5.emeraldBright }}>
              {WMS_STEPS[activeIdx].label}
            </span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 8 }}>
            {WMS_STEPS.map((step, idx) => {
              const start = STEP_START + idx * STEP_DUR;
              const fill = interpolate(frame, [start, start + STEP_DUR], [0, 1], CLAMP);
              const isCurrent = idx === activeIdx;
              const isDone = frame >= start;

              return (
                <div key={step.label} style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div
                    style={{
                      height: 7,
                      borderRadius: 999,
                      background: "rgba(255, 255, 255, 0.1)",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        width: `${fill * 100}%`,
                        height: "100%",
                        background: BRAND_V5.emeraldBright,
                      }}
                    />
                  </div>
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: isCurrent ? 800 : 600,
                      lineHeight: 1.22,
                      color: isCurrent
                        ? BRAND_V5.emeraldBright
                        : isDone
                        ? BRAND_V5.textPrimary
                        : BRAND_V5.textMuted,
                    }}
                  >
                    {step.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </BottomCalloutStrip>
    </AbsoluteFill>
  );
};

