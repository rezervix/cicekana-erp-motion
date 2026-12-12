import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BRAND, DURATIONS, SCREENS, TEXTS } from "../content";
import { ScreenCamera } from "../ScreenCamera";
import { BrowserCard, CARD, Headline, SceneShell } from "../ui";

// 11–15 sn · WMS: 5 adımlı iş akışı kartları sırayla vurgulanır
// Adım adları gerçek ekrandaki etiketlerle birebir aynıdır.
const STEPS = [
  { x: 118, name: "Mal Kabul" },
  { x: 362, name: "Kalite Kontrol" },
  { x: 606, name: "Rafa Yerleştirme" },
  { x: 849, name: "Sipariş Toplama" },
  { x: 1093, name: "Paket & Sevkiyat" },
];
const STEP_START = 22;
const STEP_LEN = 17;

export const Scene4Warehouse: React.FC = () => {
  const t = TEXTS.scene4;
  const frame = useCurrentFrame();
  const active = Math.max(0, Math.min(4, Math.floor((frame - STEP_START) / STEP_LEN)));

  return (
    <SceneShell duration={DURATIONS.scene4}>
      <Headline kicker={t.kicker} text={t.headline} />
      <BrowserCard title="Depo Yönetim Sistemi (WMS)">
        <ScreenCamera
          src={SCREENS.wms}
          width={CARD.w}
          height={CARD.h}
          clip={{ x: 95, y: 50, w: 1250, h: 650 }}
          keys={[
            { f: 0, r: { x: 100, y: 390, w: 930, h: 240 } },
            { f: 20, r: { x: 110, y: 480, w: 560, h: 140 } },
            { f: 104, r: { x: 775, y: 480, w: 560, h: 140 } },
            { f: 120, r: { x: 780, y: 480, w: 560, h: 140 } },
          ]}
          highlights={STEPS.map((s, i) => ({
            r: { x: s.x, y: 498, w: 232, h: 104 },
            from: STEP_START + i * STEP_LEN,
            to: i === 4 ? undefined : STEP_START + (i + 1) * STEP_LEN,
            fill: "rgba(225,234,107,0.10)",
          }))}
        />
      </BrowserCard>

      {/* Adım göstergesi (metin katmanı) */}
      <div
        style={{
          position: "absolute",
          left: 70,
          right: 70,
          top: CARD.y + CARD.h + CARD.bar + 60,
          fontFamily: BRAND.font,
        }}
      >
        <div style={{ display: "flex", gap: 10, marginBottom: 26 }}>
          {STEPS.map((_, i) => {
            const on = frame >= STEP_START + i * STEP_LEN;
            const p = interpolate(frame, [STEP_START + i * STEP_LEN, STEP_START + i * STEP_LEN + 10], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            });
            return (
              <div key={i} style={{ flex: 1, height: 10, borderRadius: 5, background: BRAND.gray100, overflow: "hidden" }}>
                <div style={{ width: `${(on ? p : 0) * 100}%`, height: "100%", background: BRAND.green }} />
              </div>
            );
          })}
        </div>
        <div
          style={{
            fontSize: 46,
            fontWeight: 700,
            color: BRAND.ink,
            opacity: interpolate(frame, [STEP_START - 6, STEP_START + 4], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <span style={{ color: BRAND.gray500, fontWeight: 600 }}>{active + 1}/5 · </span>
          {STEPS[active].name}
        </div>
      </div>
    </SceneShell>
  );
};

