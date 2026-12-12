import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { HrStage } from "../HrStage";
import {
  HrBackdrop,
  HrSceneHeader,
  ReelsSafeDetailBar,
} from "../MotionTypography";
import { BRAND_HR, COPY_HR, FONT_UI, HR_RECTS, VIDEO_HR } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const KANBAN_PHASE_FRAME = 162;

/**
 * Scene 3 (374 frames / 12.47s | global 479..853): İnsan Kaynakları & Yetenek Havuzu
 * Synced to insankaynakları.mp3:
 * - local 12..160:  "İnsan Kaynakları ve Yetenek Havuzu ile tüm iş başvurularını tek ekranda görüntüleyin."
 * - local 170..362: "Mülakattan teklif aşamasına ve işe alıma kadar her adımı Kanban panosunda net bir şekilde takip edin."
 *
 * Visual rules respected:
 * - Candidate full names masked; position, department, stars & stage dropdown stay crisp.
 * - Zero fake candidate card movement across Kanban columns; only authentic UI focus.
 */
export const Scene3HrTalentPool: React.FC = () => {
  const frame = useCurrentFrame();
  const isKanbanPhase = frame >= KANBAN_PHASE_FRAME;

  const phaseMix = interpolate(
    frame,
    [KANBAN_PHASE_FRAME - 6, KANBAN_PHASE_FRAME + 8],
    [0, 1],
    CLAMP
  );

  const activeKpiIdx =
    frame < 46
      ? -1
      : frame < 80
      ? 0
      : frame < 110
      ? 1
      : frame < 138
      ? 2
      : 3;

  const activeColIdx =
    frame < 162
      ? -1
      : frame < 174
      ? 0
      : frame < 204
      ? 1
      : frame < 244
      ? 2
      : frame < 302
      ? 3
      : 4; // 4 = All columns overview

  return (
    <AbsoluteFill>
      <HrBackdrop accent={BRAND_HR.cyan} />

      <HrSceneHeader
        badge={COPY_HR.scene3.badge}
        headline={COPY_HR.scene3.headline}
        highlightWords={COPY_HR.scene3.highlightWords}
        sub={
          isKanbanPhase
            ? COPY_HR.scene3.subKanban
            : COPY_HR.scene3.subOverview
        }
        accent={BRAND_HR.cyan}
      />

      {/* Full-bleed Real İnsan Kaynakları.png Stage (Candidate names masked, Daron AI excluded) */}
      <div style={{ position: "absolute", top: 432, left: 0 }}>
        <HrStage
          screen="ik"
          clip={HR_RECTS.ikWorkspaceClean}
          width={VIDEO_HR.width}
          height={604}
          enterDelay={1}
          fullBleed
          accentColor={BRAND_HR.cyan}
          keys={[
            // Step 1: Close-up on "İnsan Kaynakları & Yetenek Havuzu" header
            { f: 0, r: { x: 94, y: 108, w: 660, h: 369 } },
            { f: 34, r: { x: 94, y: 108, w: 660, h: 369 } },
            // Step 2A: Pan down to left KPI cards (7 Aday, 2 Görüşme)
            { f: 54, r: { x: 94, y: 118, w: 680, h: 380 } },
            { f: 86, r: { x: 94, y: 118, w: 680, h: 380 } },
            // Step 2B: Horizontal pan across to right KPI cards (3 Kabul, 0 Elendi)
            { f: 110, r: { x: 642, y: 118, w: 710, h: 397 } },
            { f: 148, r: { x: 642, y: 118, w: 710, h: 397 } },
            // Step 3A: Glide down to Başvurdu & Mülakat Kanban columns ("Mülakattan...")
            { f: 168, r: { x: 96, y: 356, w: 648, h: 342 } },
            { f: 196, r: { x: 96, y: 356, w: 648, h: 342 } },
            // Step 3B: Horizontal pan to Teklif Aşaması ("...teklif aşamasına...")
            { f: 214, r: { x: 422, y: 356, w: 642, h: 342 } },
            { f: 238, r: { x: 422, y: 356, w: 642, h: 342 } },
            // Step 3C: Horizontal pan to İşe Alındı ("...ve işe alıma kadar...")
            { f: 256, r: { x: 750, y: 356, w: 610, h: 342 } },
            { f: 290, r: { x: 750, y: 356, w: 610, h: 342 } },
            // Step 3D: Pull back to reveal all 4 Kanban columns cleanly ("...Kanban panosunda net bir şekilde takip edin.")
            { f: 314, r: { x: 96, y: 356, w: 1264, h: 342 } },
            { f: 374, r: { x: 96, y: 356, w: 1264, h: 342 } },
          ]}
          highlights={[
            {
              r: HR_RECTS.ikHeaderTitle,
              from: 6,
              to: 44,
              color: BRAND_HR.cyanBright,
            },
            {
              r: HR_RECTS.ikKpiTotal,
              from: 46,
              to: 80,
              color: BRAND_HR.cyanBright,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ikKpiInterview,
              from: 78,
              to: 110,
              color: BRAND_HR.cyanVivid,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ikKpiHired,
              from: 108,
              to: 138,
              color: BRAND_HR.gradientEnd,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ikKpiRejected,
              from: 136,
              to: 162,
              color: BRAND_HR.cyan,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ikColBasvurdu,
              from: 162,
              to: 176,
              color: BRAND_HR.cyan,
            },
            {
              r: HR_RECTS.ikColMulakat,
              from: 174,
              to: 204,
              color: BRAND_HR.cyanBright,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ikColTeklif,
              from: 204,
              to: 244,
              color: BRAND_HR.cyanVivid,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ikColIseAlindi,
              from: 244,
              to: 300,
              color: BRAND_HR.gradientEnd,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ikKanbanAll,
              from: 304,
              color: BRAND_HR.cyan,
            },
          ]}
        />
      </div>

      {/* Reels-Safe Contextual Summary Bar */}
      <ReelsSafeDetailBar startFrame={8} accent={BRAND_HR.cyan} top={1064}>
        {!isKanbanPhase ? (
          <div
            style={{
              fontFamily: FONT_UI,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              opacity: 1 - phaseMix,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: 0.9,
                  color: BRAND_HR.cyanBright,
                }}
              >
                ADAY HAVUZU ÖZETİ • ÖRNEK DEMO VERİLERİ
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: BRAND_HR.textSecondary,
                }}
              >
                İsimler Maskelendi
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 10,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {COPY_HR.scene3.kpis.map((item, idx) => {
                const isActive = idx === activeKpiIdx;
                return (
                  <div
                    key={item.label}
                    style={{
                      padding: "12px 12px",
                      borderRadius: 14,
                      background: isActive
                        ? "rgba(6, 182, 212, 0.16)"
                        : "rgba(255, 255, 255, 0.03)",
                      border: `1px solid ${
                        isActive ? BRAND_HR.cyan : "rgba(255, 255, 255, 0.08)"
                      }`,
                      boxShadow: isActive
                        ? `0 0 20px ${BRAND_HR.glow}`
                        : undefined,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: 0.4,
                        color: BRAND_HR.textSecondary,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {item.label}
                    </div>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "baseline",
                        justifyContent: "space-between",
                        marginTop: 6,
                      }}
                    >
                      <span
                        style={{
                          fontSize: 26,
                          fontWeight: 800,
                          color: isActive
                            ? BRAND_HR.cyanBright
                            : BRAND_HR.textPrimary,
                        }}
                      >
                        {item.value}
                      </span>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: isActive
                            ? BRAND_HR.cyanBright
                            : BRAND_HR.textSecondary,
                        }}
                      >
                        {item.tag}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ) : (
          <div
            style={{
              fontFamily: FONT_UI,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              opacity: phaseMix,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <span
                style={{
                  fontSize: 14,
                  fontWeight: 700,
                  letterSpacing: 0.9,
                  color: BRAND_HR.cyanBright,
                }}
              >
                KANBAN İŞE ALIM AŞAMALARI • ÖRNEK DEMO
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: BRAND_HR.textSecondary,
                }}
              >
                Pozisyon • Departman • Puan
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 10,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {COPY_HR.scene3.columns.map((col, idx) => {
                const isFocus = activeColIdx === 4 || activeColIdx === idx;
                return (
                  <div
                    key={col.label}
                    style={{
                      padding: "12px 12px",
                      borderRadius: 14,
                      background: isFocus
                        ? "rgba(6, 182, 212, 0.16)"
                        : "rgba(255, 255, 255, 0.03)",
                      border: `1px solid ${
                        isFocus ? BRAND_HR.cyanVivid : "rgba(255, 255, 255, 0.08)"
                      }`,
                      boxShadow: isFocus
                        ? `0 0 20px ${BRAND_HR.glow}`
                        : undefined,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: isFocus
                          ? BRAND_HR.textPrimary
                          : BRAND_HR.textSecondary,
                      }}
                    >
                      {col.label}
                    </div>
                    <div
                      style={{
                        fontSize: 22,
                        fontWeight: 800,
                        color: isFocus
                          ? BRAND_HR.cyanBright
                          : BRAND_HR.textPrimary,
                        marginTop: 4,
                      }}
                    >
                      {col.count} Aday
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </ReelsSafeDetailBar>
    </AbsoluteFill>
  );
};

