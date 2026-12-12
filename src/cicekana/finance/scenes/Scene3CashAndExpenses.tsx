import React from "react";
import {
  AbsoluteFill,
  Easing,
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
const SWITCH_START = 112;
const SWITCH_DUR = 16;

/**
 * Scene 3 (323 frames / 10.77s | global 544..867): Nakit Akışı & Harcama Dağılımı
 * Synced to finans.mp3:
 * - local 14..103:  "Aylık nakit akışı trendlerinizi anlık takip edin." -> Nakit Akışı & Aylık Trendler
 * - local 120..223: "Kiradan pazarlamaya tüm harcama dağılımınızı analiz ederek" -> Kategori Bazlı Harcama Dağılımı
 * - local 231..314: "en sık gider kalemlerinizi kontrol altına alın." -> EN SIK GİDER: Donanım & Yazılım
 */
export const Scene3CashAndExpenses: React.FC = () => {
  const frame = useCurrentFrame();

  const slideP = interpolate(
    frame,
    [SWITCH_START, SWITCH_START + SWITCH_DUR],
    [0, 1],
    {
      ...CLAMP,
      easing: Easing.inOut(Easing.cubic),
    }
  );

  const isDonutPhase = frame >= SWITCH_START + SWITCH_DUR / 2;

  return (
    <AbsoluteFill>
      <FinanceBackdrop accent={isDonutPhase ? BRAND_FINANCE.azure : BRAND_FINANCE.turquoise} />

      <FinanceSceneHeader
        badge={COPY_FINANCE.scene3.badge}
        headline={COPY_FINANCE.scene3.headline}
        highlightWords={COPY_FINANCE.scene3.highlightWords}
        sub={COPY_FINANCE.scene3.sub}
        accent={isDonutPhase ? BRAND_FINANCE.azure : BRAND_FINANCE.turquoise}
      />

      {/* Part 3A: Nakit Akışı & Aylık Trendler (slides softly left when Part 3B enters) */}
      {frame < SWITCH_START + SWITCH_DUR + 2 && (
        <div
          style={{
            position: "absolute",
            top: 492,
            left: VIDEO_FINANCE.safeSide,
            transform: `translate3d(${-slideP * 1120}px, 0, 0)`,
            opacity: interpolate(slideP, [0, 0.85, 1], [1, 0.4, 0], CLAMP),
          }}
        >
          <FinanceStage
            clip={{ x: 274, y: 334, w: 540, h: 416 }}
            width={VIDEO_FINANCE.stageW}
            height={750}
            enterDelay={1}
            accentColor={BRAND_FINANCE.turquoise}
            keys={[
              { f: 0, r: { x: 280, y: 338, w: 530, h: 400 } },
              { f: 34, r: { x: 286, y: 342, w: 518, h: 392 } },
              { f: 112, r: { x: 294, y: 346, w: 504, h: 382 } },
            ]}
            highlights={[
              {
                r: FINANS_RECTS.nakitLegend,
                from: 14,
                to: 44,
                color: BRAND_FINANCE.turquoiseBright,
              },
              {
                r: FINANS_RECTS.gelirDot,
                from: 34,
                to: 78,
                color: BRAND_FINANCE.turquoiseVivid,
              },
              {
                r: FINANS_RECTS.giderDot,
                from: 64,
                to: 120,
                color: BRAND_FINANCE.coral,
              },
            ]}
          />
        </div>
      )}

      {/* Part 3B: Kategori Bazlı Harcama Dağılımı + EN SIK GİDER: Donanım & Yazılım */}
      {frame >= SWITCH_START - 2 && (
        <div
          style={{
            position: "absolute",
            top: 502,
            left: VIDEO_FINANCE.safeSide,
            transform: `translate3d(${(1 - slideP) * 1120}px, 0, 0)`,
          }}
        >
          <FinanceStage
            clip={{ x: 814, y: 336, w: 534, h: 368 }}
            width={VIDEO_FINANCE.stageW}
            height={684}
            enterDelay={SWITCH_START}
            accentColor={BRAND_FINANCE.azure}
            keys={[
              { f: SWITCH_START, r: { x: 818, y: 340, w: 526, h: 362 } },
              { f: 224, r: { x: 824, y: 342, w: 516, h: 356 } },
              // Subtle lock toward upper-right EN SIK GİDER badge + donut
              { f: 274, r: { x: 836, y: 342, w: 508, h: 358 } },
              { f: 323, r: { x: 836, y: 342, w: 508, h: 358 } },
            ]}
            highlights={[
              {
                r: FINANS_RECTS.donutRing,
                from: 132,
                to: 190,
                color: BRAND_FINANCE.azure,
              },
              {
                r: FINANS_RECTS.donutLegend,
                from: 178,
                to: 226,
                color: BRAND_FINANCE.amber,
              },
              {
                r: FINANS_RECTS.enSikGiderBadge,
                from: 228,
                color: BRAND_FINANCE.turquoiseVivid,
                dimOutside: true,
              },
            ]}
          />
        </div>
      )}

      {/* Contextual Real-Data Readout Strip */}
      <BottomDetailBar
        startFrame={10}
        accent={isDonutPhase ? BRAND_FINANCE.azure : BRAND_FINANCE.turquoise}
        top={1268}
      >
        {!isDonutPhase ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 16,
              fontFamily: FONT_UI,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: 0.8,
                  color: BRAND_FINANCE.turquoiseBright,
                }}
              >
                NAKİT AKIŞI &amp; AYLIK TRENDLER • KAS 2026
              </div>
              <div
                style={{
                  fontSize: 23,
                  fontWeight: 700,
                  color: BRAND_FINANCE.textPrimary,
                  marginTop: 6,
                }}
              >
                Gelir-Gider Karşılaştırması
              </div>
            </div>

            <div style={{ display: "flex", gap: 14 }}>
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: 12,
                  background: "rgba(6, 182, 212, 0.14)",
                  border: "1px solid rgba(6, 182, 212, 0.45)",
                  fontSize: 20,
                  fontWeight: 800,
                  color: BRAND_FINANCE.turquoiseBright,
                }}
              >
                ● Gelir ₺1.250.000
              </div>
              <div
                style={{
                  padding: "10px 16px",
                  borderRadius: 12,
                  background: BRAND_FINANCE.coralSoft,
                  border: "1px solid rgba(251, 113, 133, 0.45)",
                  fontSize: 20,
                  fontWeight: 800,
                  color: BRAND_FINANCE.coral,
                }}
              >
                ● Gider ₺480.000
              </div>
            </div>
          </div>
        ) : (
          <div style={{ fontFamily: FONT_UI }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                marginBottom: 14,
              }}
            >
              <span
                style={{
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: 0.8,
                  color: BRAND_FINANCE.textMuted,
                }}
              >
                MALİYET AĞIRLIK MERKEZLERİ
              </span>
              <span
                style={{
                  padding: "6px 14px",
                  borderRadius: 999,
                  background: "rgba(6, 182, 212, 0.18)",
                  border: "1px solid rgba(6, 182, 212, 0.55)",
                  fontSize: 15,
                  fontWeight: 800,
                  color: BRAND_FINANCE.turquoiseBright,
                }}
              >
                EN SIK GİDER: Donanım &amp; Yazılım
              </span>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1.3fr 1.2fr", gap: 10 }}>
              {[
                { label: "Kira", color: BRAND_FINANCE.turquoiseVivid },
                { label: "Donanım & Yazılım", color: BRAND_FINANCE.azure },
                { label: "Pazarlama & Reklam", color: BRAND_FINANCE.amber },
              ].map((cat) => (
                <div
                  key={cat.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                    padding: "11px 12px",
                    borderRadius: 12,
                    background: "rgba(255, 255, 255, 0.04)",
                    border: `1px solid ${cat.color}55`,
                  }}
                >
                  <span
                    style={{
                      width: 10,
                      height: 10,
                      borderRadius: "50%",
                      background: cat.color,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 17,
                      fontWeight: 700,
                      color: BRAND_FINANCE.textPrimary,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {cat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </BottomDetailBar>
    </AbsoluteFill>
  );
};

