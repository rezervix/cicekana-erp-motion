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
const KPI_PHASE_FRAME = 236;

/**
 * Scene 4 (384 frames / 12.80s | global 841..1225): Personel Talep Merkezi
 * Synced to insankaynakları.mp3:
 * - local 12..232:  "Personel Talep Merkezi ile çalışanlarınızın izin, avans, IT donanım ve ofis taleplerini tek tablodan yönetin."
 * - local 239..374: "Onay bekleyen işlemleri ve aylık harcama bütçesini anlık olarak kontrol edin."
 *
 * Truthfulness compliance:
 * - On-screen copy avoids unverified "anlık" phrasing; presents verified KPI & table summaries cleanly.
 * - Daron AMA AI floating pill (x >= 1138, y >= 700) is excluded across every keyframe & clip.
 */
export const Scene4RequestCenter: React.FC = () => {
  const frame = useCurrentFrame();
  const isKpiPhase = frame >= KPI_PHASE_FRAME;
  const phaseMix = interpolate(
    frame,
    [KPI_PHASE_FRAME - 6, KPI_PHASE_FRAME + 8],
    [0, 1],
    CLAMP
  );

  // Switch clip seamlessly at f=238 (while camera is focused on upper-left KPI 1, clear of both edges)
  const activeClip =
    frame < 238 ? HR_RECTS.ptmTableAndStatusClean : HR_RECTS.ptmWorkspaceCleanUpper;

  const activeRowIdx =
    frame < 104
      ? -1
      : frame < 142
      ? 0
      : frame < 172
      ? 1
      : frame < 204
      ? 2
      : 3;

  const activeKpiIdx =
    frame < 244 ? -1 : frame < 294 ? 0 : frame < 342 ? 1 : 2;

  return (
    <AbsoluteFill>
      <HrBackdrop accent={BRAND_HR.cyanVivid} />

      <HrSceneHeader
        badge={COPY_HR.scene4.badge}
        headline={COPY_HR.scene4.headline}
        highlightWords={COPY_HR.scene4.highlightWords}
        sub={
          isKpiPhase
            ? COPY_HR.scene4.subControl
            : COPY_HR.scene4.subCategories
        }
        accent={BRAND_HR.cyanVivid}
      />

      {/* Full-bleed Real Personel Talep Merkezi.png Stage */}
      <div style={{ position: "absolute", top: 432, left: 0 }}>
        <HrStage
          screen="ptm"
          clip={activeClip}
          width={VIDEO_HR.width}
          height={604}
          enterDelay={1}
          fullBleed
          accentColor={BRAND_HR.cyanVivid}
          keys={[
            // 1. Enter on Personel Talep Merkezi header
            { f: 0, r: { x: 96, y: 106, w: 660, h: 369 } },
            { f: 38, r: { x: 96, y: 106, w: 660, h: 369 } },
            // 2. Close-up on Category Tabs (Tümü, Finans, IT, İzinler, Ofis, Satın Alma)
            { f: 56, r: { x: 96, y: 300, w: 540, h: 302 } },
            { f: 96, r: { x: 96, y: 300, w: 540, h: 302 } },
            // 3A. Controlled glide down into Requests Table (ID, Kategori, Talep Başlığı)
            { f: 114, r: { x: 96, y: 412, w: 636, h: 346 } },
            { f: 162, r: { x: 96, y: 412, w: 636, h: 346 } },
            // 3B. Pan across to show Title + Status Badges (Beklemede, Onaylandı, Tamamlandı) clear of AI pill
            { f: 184, r: { x: 398, y: 412, w: 690, h: 346 } },
            { f: 228, r: { x: 398, y: 412, w: 690, h: 346 } },
            // 4. Glide up to KPI Card 1 (Onay Bekleyen Talepler: 2 Adet)
            { f: 248, r: { x: 94, y: 184, w: 540, h: 302 } },
            { f: 288, r: { x: 94, y: 184, w: 540, h: 302 } },
            // 5. Horizontal pan to KPI Card 2 (Bu Ayki Harcamalar: ₺23.500)
            { f: 306, r: { x: 356, y: 184, w: 540, h: 302 } },
            { f: 336, r: { x: 356, y: 184, w: 540, h: 302 } },
            // 6. Controlled pull-back displaying all 4 KPI cards & category tabs together
            { f: 356, r: { x: 94, y: 170, w: 1254, h: 520 } },
            { f: 384, r: { x: 94, y: 170, w: 1254, h: 520 } },
          ]}
          highlights={[
            {
              r: HR_RECTS.ptmHeaderTitle,
              from: 6,
              to: 46,
              color: BRAND_HR.cyanBright,
            },
            {
              r: HR_RECTS.ptmCategoryTabs,
              from: 50,
              to: 104,
              color: BRAND_HR.cyanVivid,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ptmRow1,
              from: 106,
              to: 142,
              color: BRAND_HR.amber,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ptmRow2,
              from: 140,
              to: 172,
              color: BRAND_HR.gradientEnd,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ptmRow3,
              from: 170,
              to: 204,
              color: BRAND_HR.amber,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ptmRow4,
              from: 202,
              to: 234,
              color: BRAND_HR.cyanBright,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ptmKpiPending,
              from: 244,
              to: 294,
              color: BRAND_HR.amber,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ptmKpiBudget,
              from: 294,
              to: 344,
              color: BRAND_HR.cyanVivid,
              dimOutside: true,
            },
            {
              r: HR_RECTS.ptmKpiRow,
              from: 348,
              color: BRAND_HR.cyan,
            },
          ]}
        />
      </div>

      {/* Reels-Safe Contextual Data Strip */}
      <ReelsSafeDetailBar startFrame={8} accent={BRAND_HR.cyanVivid} top={1064}>
        {!isKpiPhase ? (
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
                {frame < 104
                  ? "TALEP KATEGORİ SEKMELERİ"
                  : "TEK TABLODA TALEP VE DURUM TAKİBİ"}
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: BRAND_HR.textSecondary,
                }}
              >
                Örnek Demo Kayıtları
              </span>
            </div>

            {frame < 104 ? (
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  gap: 10,
                }}
              >
                {COPY_HR.scene4.categories.map((cat, idx) => (
                  <div
                    key={cat}
                    style={{
                      padding: "10px 18px",
                      borderRadius: 12,
                      background:
                        idx === 0
                          ? "rgba(6, 182, 212, 0.22)"
                          : "rgba(255, 255, 255, 0.04)",
                      border: `1px solid ${
                        idx === 0
                          ? BRAND_HR.cyanBright
                          : "rgba(6, 182, 212, 0.30)"
                      }`,
                      fontSize: 18,
                      fontWeight: 700,
                      color:
                        idx === 0 ? BRAND_HR.textPrimary : BRAND_HR.textSoft,
                    }}
                  >
                    {cat}
                  </div>
                ))}
              </div>
            ) : (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(4, 1fr)",
                  gap: 10,
                }}
              >
                {COPY_HR.scene4.tableRows.map((row, idx) => {
                  const isFocus = idx === activeRowIdx;
                  return (
                    <div
                      key={row.id}
                      style={{
                        padding: "12px 12px",
                        borderRadius: 14,
                        background: isFocus
                          ? "rgba(6, 182, 212, 0.16)"
                          : "rgba(255, 255, 255, 0.03)",
                        border: `1px solid ${
                          isFocus
                            ? BRAND_HR.cyanVivid
                            : "rgba(255, 255, 255, 0.08)"
                        }`,
                      }}
                    >
                      <div
                        style={{
                          fontSize: 12,
                          fontWeight: 700,
                          color: isFocus
                            ? BRAND_HR.cyanBright
                            : BRAND_HR.textSecondary,
                        }}
                      >
                        {row.category}
                      </div>
                      <div
                        style={{
                          fontSize: 16,
                          fontWeight: 800,
                          color: BRAND_HR.textPrimary,
                          marginTop: 6,
                        }}
                      >
                        {row.status}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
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
                ONAY VE HARCAMA ÖZETİ • ÖRNEK DEMO VERİLERİ
              </span>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 600,
                  color: BRAND_HR.textSecondary,
                }}
              >
                4 Özet Kartı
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
              {COPY_HR.scene4.kpis.map((item, idx) => {
                const isFocus =
                  activeKpiIdx === 2 ? idx <= 3 : idx === activeKpiIdx;
                return (
                  <div
                    key={item.label}
                    style={{
                      padding: "12px 10px",
                      borderRadius: 14,
                      background: isFocus
                        ? "rgba(6, 182, 212, 0.16)"
                        : "rgba(255, 255, 255, 0.03)",
                      border: `1px solid ${
                        isFocus
                          ? BRAND_HR.cyanVivid
                          : "rgba(255, 255, 255, 0.08)"
                      }`,
                      boxShadow: isFocus
                        ? `0 0 18px ${BRAND_HR.glow}`
                        : undefined,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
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
                        fontSize: 22,
                        fontWeight: 800,
                        color: isFocus
                          ? BRAND_HR.cyanBright
                          : BRAND_HR.textPrimary,
                        marginTop: 5,
                      }}
                    >
                      {item.value}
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

