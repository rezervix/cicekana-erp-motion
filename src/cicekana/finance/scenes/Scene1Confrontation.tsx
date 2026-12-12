import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { FinanceStage, RealScreenSlice } from "../FinanceStage";
import {
  BottomDetailBar,
  FinanceBackdrop,
  FinanceSceneHeader,
} from "../MotionTypography";
import {
  BRAND_FINANCE,
  COPY_FINANCE,
  FINANS_RECTS,
  FONT_UI,
  VIDEO_FINANCE,
} from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Scene 1 (210 frames / 7.00s): Finansal Yüzleşme
 * Synced to finans.mp3:
 * - f 6..83:   "İşletmenizin cirosunu biliyor olabilirsiniz." (Header + Toplam Gelir ₺1.250.000)
 * - f 101..194:"Peki ya şu an kasadaki gerçek net durumunuzu?" (Macro push-in onto NET DURUM +₺770.000 Kasa)
 */
export const Scene1Confrontation: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const detailP = spring({
    frame: frame - 102,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });

  return (
    <AbsoluteFill>
      <FinanceBackdrop accent={BRAND_FINANCE.turquoise} />

      <FinanceSceneHeader
        badge={COPY_FINANCE.scene1.badge}
        headline={COPY_FINANCE.scene1.headline}
        highlightWords={COPY_FINANCE.scene1.highlightWords}
        sub={COPY_FINANCE.scene1.sub}
        accent={BRAND_FINANCE.turquoise}
      />

      {/* Full-bleed architectural Real Finans.png stage (zero device mockups) */}
      <div style={{ position: "absolute", top: 495, left: 0 }}>
        <FinanceStage
          clip={FINANS_RECTS.workspaceMain}
          width={VIDEO_FINANCE.width}
          height={608}
          enterDelay={0}
          fullBleed
          accentColor={BRAND_FINANCE.turquoise}
          keys={[
            // Beat 1A: Establish Kurumsal Finans + Toplam Gelir / Gider / Net Durum
            { f: 0, r: { x: 268, y: 112, w: 720, h: 405 } },
            { f: 84, r: { x: 268, y: 112, w: 720, h: 405 } },
            // Beat 1B: Smooth controlled push-in onto NET DURUM (+₺770.000 Kasa)
            { f: 148, r: { x: 635, y: 174, w: 360, h: 202 } },
            { f: 210, r: { x: 642, y: 178, w: 346, h: 194 } },
          ]}
          highlights={[
            {
              r: FINANS_RECTS.kpiGelir,
              from: 18,
              to: 84,
              color: BRAND_FINANCE.turquoiseBright,
            },
            {
              r: FINANS_RECTS.kpiNetDurum,
              from: 98,
              color: BRAND_FINANCE.turquoiseVivid,
              dimOutside: true,
            },
          ]}
        />
      </div>

      {/* Layered Real-UI Detail Focus Strip synced to "gerçek net durumunuzu" */}
      <BottomDetailBar startFrame={88} accent={BRAND_FINANCE.turquoise} top={1145}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            fontFamily: FONT_UI,
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 8, flex: 1 }}>
            <div
              style={{
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 1.1,
                color: BRAND_FINANCE.turquoiseBright,
              }}
            >
              NET KASA POZİSYONU • ÖRNEK VERİ
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 800,
                lineHeight: 1.25,
                color: BRAND_FINANCE.textPrimary,
              }}
            >
              Ciro Tek Başına Yetmez
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 500,
                lineHeight: 1.38,
                color: BRAND_FINANCE.textSecondary,
                opacity: interpolate(detailP, [0, 0.5], [0.55, 1], CLAMP),
              }}
            >
              Gelir, gider ve kasa bakiyesi aynı ekranda netleşir.
            </div>
          </div>

          <RealScreenSlice
            rect={{ x: 706, y: 206, w: 216, h: 108 }}
            width={340}
            height={170}
            enterFrame={96}
            accentColor={BRAND_FINANCE.turquoiseVivid}
          />
        </div>
      </BottomDetailBar>
    </AbsoluteFill>
  );
};

