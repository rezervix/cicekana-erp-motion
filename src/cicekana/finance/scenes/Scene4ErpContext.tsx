import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { FinanceStage, RealScreenSlice } from "../FinanceStage";
import {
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
 * Scene 4 (369 frames / 12.30s | global 855..1224): ERP İçinde Finansal Yönetim
 * Synced to finans.mp3:
 * - local 14..104:  "Şube bilançonuzu, gelir-gider akışınızı" -> Sol ERP Menü + Merkez Şube + Finans & Hesaplama
 * - local 106..244: "ve kasa yönetiminizi tüm şirket operasyonunuzla aynı merkezde birleştirin." -> Full 1366x710 ERP interface
 * - local 259..359: "Finansal kararlarınızı gecikmeden, net verilerle alın." -> Complete overview + aspect-matched detail layers
 */
export const Scene4ErpContext: React.FC = () => {
  const frame = useCurrentFrame();
  const detailCardsOp = interpolate(frame, [20, 44], [0, 1], CLAMP);

  return (
    <AbsoluteFill>
      <FinanceBackdrop accent={BRAND_FINANCE.turquoise} />

      <FinanceSceneHeader
        badge={COPY_FINANCE.scene4.badge}
        headline={COPY_FINANCE.scene4.headline}
        highlightWords={COPY_FINANCE.scene4.highlightWords}
        sub={COPY_FINANCE.scene4.sub}
        accent={BRAND_FINANCE.turquoise}
      />

      {/* Full-bleed Master Real ERP Stage (1080 x 562 matches 1366 x 710 exactly) */}
      <div style={{ position: "absolute", top: 472, left: 0 }}>
        <FinanceStage
          clip={FINANS_RECTS.fullErp}
          width={VIDEO_FINANCE.width}
          height={562}
          enterDelay={1}
          fullBleed
          accentColor={BRAND_FINANCE.turquoise}
          keys={[
            // Beat 4A: Start zoomed cleanly on Left Sidebar + Branch + Finans & Hesaplama
            { f: 0, r: { x: 0, y: 92, w: 780, h: 406 } },
            { f: 96, r: { x: 0, y: 92, w: 780, h: 406 } },
            // Beat 4B: Smooth panoramic pull-back showing complete ERP + Finance workspace
            { f: 168, r: { x: 0, y: 46, w: 1366, h: 710 } },
            // Beat 4C: Steady authoritative master hold
            { f: 369, r: { x: 0, y: 46, w: 1366, h: 710 } },
          ]}
          highlights={[
            {
              r: FINANS_RECTS.sidebarBranch,
              from: 14,
              to: 54,
              color: BRAND_FINANCE.azure,
            },
            {
              r: FINANS_RECTS.sidebarFinansActive,
              from: 48,
              to: 120,
              color: BRAND_FINANCE.turquoiseVivid,
              dimOutside: true,
            },
            {
              r: { x: 266, y: 112, w: 1086, h: 632 },
              from: 174,
              to: 256,
              color: BRAND_FINANCE.turquoise,
            },
            {
              r: FINANS_RECTS.sidebarFinansActive,
              from: 258,
              color: BRAND_FINANCE.turquoiseVivid,
            },
          ]}
        />
      </div>

      {/* Aspect-matched Real-UI Detail Layers framing the lower safe zone */}
      <div
        style={{
          position: "absolute",
          top: 1056,
          left: VIDEO_FINANCE.safeSide,
          right: VIDEO_FINANCE.safeSide,
          display: "flex",
          gap: 20,
          alignItems: "flex-start",
          opacity: detailCardsOp,
        }}
      >
        {/* Left Detail Column: Branch Selector + Complete ERP Module Sidebar */}
        <div style={{ width: 260, flexShrink: 0, display: "flex", flexDirection: "column", gap: 8 }}>
          <div
            style={{
              fontFamily: FONT_UI,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 0.9,
              color: BRAND_FINANCE.turquoiseBright,
            }}
          >
            SOL ERP MENÜSÜ
          </div>
          <RealScreenSlice
            rect={{ x: 8, y: 102, w: 228, h: 492 }}
            width={260}
            height={560}
            enterFrame={18}
            accentColor={BRAND_FINANCE.turquoise}
          />
        </div>

        {/* Right Detail Column: Branch/Period Header + Filter/Action + Both Charts */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 14 }}>
          <div
            style={{
              fontFamily: FONT_UI,
              fontSize: 13,
              fontWeight: 700,
              letterSpacing: 0.9,
              color: BRAND_FINANCE.azure,
            }}
          >
            ŞUBE, DÖNEM FİLTRESİ VE FİNANS PANELLERİ
          </div>

          {/* Kurumsal Finans Header + Branch Subtitle */}
          <RealScreenSlice
            rect={{ x: 280, y: 118, w: 444, h: 54 }}
            width={698}
            height={85}
            enterFrame={42}
            accentColor={BRAND_FINANCE.turquoise}
          />

          {/* Bu Ay + + Yeni İşlem Ekle + Net Durum Row */}
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr", gap: 14, alignItems: "center" }}>
            <RealScreenSlice
              rect={{ x: 1068, y: 110, w: 280, h: 72 }}
              width={376}
              height={96}
              enterFrame={78}
              accentColor={BRAND_FINANCE.azure}
            />
            <RealScreenSlice
              rect={{ x: 704, y: 204, w: 218, h: 108 }}
              width={308}
              height={152}
              enterFrame={116}
              accentColor={BRAND_FINANCE.turquoiseVivid}
            />
          </div>

          {/* Real Chart Panels Side-by-Side */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <RealScreenSlice
              rect={{ x: 286, y: 344, w: 518, h: 396 }}
              width={342}
              height={262}
              enterFrame={156}
              accentColor={BRAND_FINANCE.turquoise}
            />
            <RealScreenSlice
              rect={{ x: 824, y: 344, w: 516, h: 356 }}
              width={342}
              height={236}
              enterFrame={172}
              accentColor={BRAND_FINANCE.azure}
            />
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
