import React from "react";
import {
  AbsoluteFill,
  interpolate,
  useCurrentFrame,
} from "remotion";
import { FinanceStage } from "../FinanceStage";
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
 * Scene 2 (358 frames / 11.93s | global 198..556): Tek Bakışta Finansal Görünüm
 * Synced to finans.mp3:
 * - local 15..86:   "Farklı tablolar arasında zaman kaybetmeyin." (Header + Bu Ay + Yeni İşlem Ekle)
 * - local 105..206: "Çiçekana ERP ile toplam gelir ve giderinizi," (Toplam Gelir ₺1.250.000 & Toplam Gider ₺480.000)
 * - local 212..256: "borç yükümlülüklerinizi" (Net Durum +₺770.000 & Toplam Borç ₺0)
 * - local 260..344: "ve beklenen tahsilatlarınızı tek bakışta görün." (Beklenen Tahsilat ₺0 -> Full 5-card row)
 */
export const Scene2Overview: React.FC = () => {
  const frame = useCurrentFrame();

  // Active pillar index synced with horizontal camera sweep
  const activePillar =
    frame < 206 ? 0 : frame < 258 ? 1 : 2;

  return (
    <AbsoluteFill>
      <FinanceBackdrop accent={BRAND_FINANCE.turquoise} />

      <FinanceSceneHeader
        badge={COPY_FINANCE.scene2.badge}
        headline={COPY_FINANCE.scene2.headline}
        highlightWords={COPY_FINANCE.scene2.highlightWords}
        accent={BRAND_FINANCE.turquoise}
      />

      {/* Full-width Real ERP Horizontal Camera Sweep across all 5 Summary Cards */}
      <div style={{ position: "absolute", top: 448, left: 0 }}>
        <FinanceStage
          clip={FINANS_RECTS.workspaceMain}
          width={VIDEO_FINANCE.width}
          height={608}
          enterDelay={1}
          fullBleed
          accentColor={BRAND_FINANCE.turquoise}
          keys={[
            // Beat 2A: Wide header & controls ("Farklı tablolar arasında zaman kaybetmeyin.")
            { f: 0, r: { x: 268, y: 110, w: 1084, h: 610 } },
            { f: 34, r: { x: 785, y: 110, w: 565, h: 318 } },
            { f: 92, r: { x: 785, y: 110, w: 565, h: 318 } },
            // Beat 2B: Cards 1 & 2 (Toplam Gelir + Toplam Gider)
            { f: 130, r: { x: 274, y: 175, w: 452, h: 254 } },
            { f: 196, r: { x: 274, y: 175, w: 452, h: 254 } },
            // Beat 2C: Cards 3 & 4 (Net Durum + Toplam Borç)
            { f: 222, r: { x: 696, y: 175, w: 452, h: 254 } },
            { f: 252, r: { x: 696, y: 175, w: 452, h: 254 } },
            // Beat 2D: Cards 4 & 5 (Toplam Borç + Beklenen Tahsilat)
            { f: 274, r: { x: 896, y: 175, w: 452, h: 254 } },
            { f: 304, r: { x: 896, y: 175, w: 452, h: 254 } },
            // Beat 2E: Smooth pull-back displaying ALL 5 metric cards together
            { f: 328, r: { x: 266, y: 112, w: 1086, h: 610 } },
            { f: 358, r: { x: 266, y: 112, w: 1086, h: 610 } },
          ]}
          highlights={[
            {
              r: FINANS_RECTS.buAyFilter,
              from: 34,
              to: 66,
              color: BRAND_FINANCE.azure,
            },
            {
              r: FINANS_RECTS.yeniIslemBtn,
              from: 64,
              to: 104,
              color: BRAND_FINANCE.turquoiseVivid,
            },
            {
              r: FINANS_RECTS.kpiGelir,
              from: 136,
              to: 172,
              color: BRAND_FINANCE.turquoiseBright,
              dimOutside: true,
            },
            {
              r: FINANS_RECTS.kpiGider,
              from: 170,
              to: 204,
              color: BRAND_FINANCE.coral,
              dimOutside: true,
            },
            {
              r: FINANS_RECTS.kpiBorc,
              from: 214,
              to: 256,
              color: BRAND_FINANCE.textPrimary,
              dimOutside: true,
            },
            {
              r: FINANS_RECTS.kpiTahsilat,
              from: 264,
              to: 312,
              color: BRAND_FINANCE.azure,
              dimOutside: true,
            },
            {
              r: { x: 274, y: 204, w: 1068, h: 112 },
              from: 322,
              color: BRAND_FINANCE.turquoise,
            },
          ]}
        />
      </div>

      {/* Synchronized Highlight Callout Pillars matching Real Card Order */}
      <BottomDetailBar startFrame={14} accent={BRAND_FINANCE.turquoise} top={1095}>
        <div style={{ fontFamily: FONT_UI, display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Row 1: All 5 exact original card metrics */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(5, 1fr)",
              gap: 10,
              paddingBottom: 14,
              borderBottom: "1px solid rgba(255,255,255,0.09)",
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {[
              { name: "TOPLAM GELİR", val: "₺1.250.000", col: BRAND_FINANCE.textPrimary, active: frame >= 136 && frame < 172 },
              { name: "TOPLAM GİDER", val: "₺480.000", col: BRAND_FINANCE.coral, active: frame >= 170 && frame < 204 },
              { name: "NET DURUM", val: "+₺770.000", col: BRAND_FINANCE.turquoiseBright, active: frame >= 322 },
              { name: "TOPLAM BORÇ", val: "₺0", col: BRAND_FINANCE.textPrimary, active: frame >= 214 && frame < 256 },
              { name: "BEKLENEN TAHSİLAT", val: "₺0", col: BRAND_FINANCE.azure, active: frame >= 264 && frame < 312 },
            ].map((item) => (
              <div
                key={item.name}
                style={{
                  padding: "10px 8px",
                  borderRadius: 12,
                  background: item.active ? "rgba(6, 182, 212, 0.14)" : "rgba(255,255,255,0.03)",
                  border: `1px solid ${item.active ? "rgba(6, 182, 212, 0.55)" : "rgba(255,255,255,0.07)"}`,
                  textAlign: "center",
                }}
              >
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: 0.4,
                    color: BRAND_FINANCE.textMuted,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                  }}
                >
                  {item.name}
                </div>
                <div
                  style={{
                    fontSize: 21,
                    fontWeight: 800,
                    color: item.col,
                    marginTop: 4,
                  }}
                >
                  {item.val}
                </div>
              </div>
            ))}
          </div>

          {/* Row 2: 3 Key Insight Pills */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {COPY_FINANCE.scene2.pillars.map((p, idx) => {
              const isFocus = idx === activePillar || frame >= 322;
              const op = interpolate(
                frame,
                [18 + idx * 8, 32 + idx * 8],
                [0, 1],
                CLAMP
              );
              return (
                <div
                  key={p.key}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 14,
                    background: isFocus
                      ? "rgba(6, 182, 212, 0.12)"
                      : "rgba(255, 255, 255, 0.03)",
                    border: `1px solid ${
                      isFocus ? "rgba(6, 182, 212, 0.45)" : "rgba(255, 255, 255, 0.08)"
                    }`,
                    opacity: op,
                  }}
                >
                  <div
                    style={{
                      fontSize: 15,
                      fontWeight: 700,
                      color: isFocus ? BRAND_FINANCE.textPrimary : BRAND_FINANCE.textSecondary,
                      lineHeight: 1.28,
                    }}
                  >
                    {p.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </BottomDetailBar>
    </AbsoluteFill>
  );
};

