import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CustomerStage } from "./CustomerStage";
import {
  BottomDetailBar,
  CustomersBackdrop,
  CustomersSceneHeader,
} from "./MotionTypography";
import {
  BRAND_CUSTOMERS,
  COPY_CUSTOMERS,
  CUSTOMER_RECTS,
  FONT_UI,
  VIDEO_CUSTOMERS,
} from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const REVEAL_FRAME = 148;

const SCATTERED_CARDS = [
  {
    title: "Excel Tabloları",
    tag: "Dağınık",
    color: BRAND_CUSTOMERS.amber,
    soft: BRAND_CUSTOMERS.amberSoft,
    rot: -1.8,
    dx: -16,
    dy: -10,
    bars: [0.82, 0.56, 0.7],
  },
  {
    title: "İletişim Notları",
    tag: "Parçalı",
    color: BRAND_CUSTOMERS.coral,
    soft: BRAND_CUSTOMERS.coralSoft,
    rot: 1.5,
    dx: 16,
    dy: -12,
    bars: [0.64, 0.88, 0.52],
  },
  {
    title: "Sipariş Kayıtları",
    tag: "Ayrı Klasörler",
    color: BRAND_CUSTOMERS.amber,
    soft: BRAND_CUSTOMERS.amberSoft,
    rot: 1.2,
    dx: -14,
    dy: 12,
    bars: [0.76, 0.48, 0.84],
  },
  {
    title: "Müşteri Öncelikleri",
    tag: "Belirsiz",
    color: BRAND_CUSTOMERS.coral,
    soft: BRAND_CUSTOMERS.coralSoft,
    rot: -1.4,
    dx: 18,
    dy: 10,
    bars: [0.5, 0.72, 0.42],
  },
] as const;

/**
 * Scattered records chaos opening stage (frames 0..158) before magnetic
 * convergence and cyan mask wipe into the real Çiçekana ERP Müşteriler screen.
 */
const ScatteredRecordsStage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const converge = interpolate(frame, [REVEAL_FRAME - 18, REVEAL_FRAME + 6], [0, 1], CLAMP);
  const stageOp = interpolate(frame, [REVEAL_FRAME - 4, REVEAL_FRAME + 10], [1, 0], CLAMP);

  return (
    <div
      style={{
        position: "absolute",
        top: 442,
        left: VIDEO_CUSTOMERS.safeSide,
        width: VIDEO_CUSTOMERS.stageW,
        height: 590,
        borderRadius: 22,
        overflow: "hidden",
        background: "linear-gradient(165deg, #091726 0%, #040B14 100%)",
        border: `1px solid ${BRAND_CUSTOMERS.cardBorder}`,
        boxShadow: `0 32px 84px rgba(0, 0, 0, 0.74), 0 0 42px ${BRAND_CUSTOMERS.glow}`,
        padding: 30,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        opacity: stageOp,
        transform: `scale(${interpolate(converge, [0, 1], [1, 0.92], CLAMP)})`,
      }}
    >
      {/* 2x2 Scattered Fragment Cards with subtle parallax drift */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 22,
          flex: 1,
        }}
      >
        {SCATTERED_CARDS.map((c, idx) => {
          const p = spring({
            frame: frame - (4 + idx * 6),
            fps,
            config: { damping: 18, stiffness: 175, mass: 0.8 },
          });
          const drift = Math.sin(frame / 16 + idx * 1.4) * 5;
          const pullFactor = 1 - converge;
          const tx = c.dx * pullFactor;
          const ty = (c.dy + drift) * pullFactor + interpolate(p, [0, 1], [32, 0], CLAMP);
          const rot = c.rot * pullFactor;

          return (
            <div
              key={c.title}
              style={{
                borderRadius: 18,
                padding: "22px 24px",
                background: "rgba(10, 29, 46, 0.72)",
                border: `1px solid ${c.color}48`,
                boxShadow: "0 16px 36px rgba(0, 0, 0, 0.42)",
                transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${interpolate(
                  p,
                  [0, 1],
                  [0.9, 1],
                  CLAMP
                )})`,
                opacity: interpolate(p, [0, 0.35], [0, 1], CLAMP),
                fontFamily: FONT_UI,
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 10,
                }}
              >
                <span
                  style={{
                    fontSize: 21,
                    fontWeight: 800,
                    color: BRAND_CUSTOMERS.textPrimary,
                  }}
                >
                  {c.title}
                </span>
                <span
                  style={{
                    padding: "4px 12px",
                    borderRadius: 999,
                    fontSize: 14,
                    fontWeight: 700,
                    background: c.soft,
                    color: c.color,
                    border: `1px solid ${c.color}44`,
                    whiteSpace: "nowrap",
                  }}
                >
                  {c.tag}
                </span>
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {c.bars.map((w, bIdx) => (
                  <div
                    key={bIdx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "10px 14px",
                      borderRadius: 10,
                      background: "rgba(4, 11, 20, 0.65)",
                      border: "1px solid rgba(255, 255, 255, 0.06)",
                    }}
                  >
                    <div
                      style={{
                        width: `${w * 68}%`,
                        height: 10,
                        borderRadius: 999,
                        background: "rgba(148, 163, 184, 0.25)",
                      }}
                    />
                    <span
                      style={{
                        fontSize: 15,
                        fontWeight: 700,
                        color: c.color,
                      }}
                    >
                      ?
                    </span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Fragmented warning ribbon */}
      <div
        style={{
          marginTop: 20,
          alignSelf: "center",
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 22px",
          borderRadius: 999,
          background: "rgba(251, 113, 133, 0.12)",
          border: "1px solid rgba(251, 113, 133, 0.36)",
          fontFamily: FONT_UI,
          fontSize: 16,
          fontWeight: 700,
          color: "#FDA4AF",
        }}
      >
        <span>Merkezi Müşteri Hafızası Olmadan Takip Zorlaşır</span>
      </div>
    </div>
  );
};

/**
 * Scene 1 (393 frames / 13.10s | global 0..393): Müşteri Hafızanız Nerede?
 * Synced to müşteriler.mp3:
 * - f 6..143:   "Müşterilerinizin bilgileri ve geçmişi hâlâ farklı tablolarda mı dağılıyor?"
 * - f 157..275: "Yoksa tüm portföyünüz tek bir merkezde kontrolünüz altında mı?"
 * - f 287..381: "Çiçekana ERP ile dağınık kayıtlara son verin."
 */
export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const showRealScreen = frame >= REVEAL_FRAME - 4;
  const revealClip = interpolate(
    frame,
    [REVEAL_FRAME - 4, REVEAL_FRAME + 16],
    [100, 0],
    CLAMP
  );

  const kpiItems = [
    {
      label: "AKTİF MÜŞTERİ",
      val: "14",
      tag: "Portföy",
      active: frame >= 246 && frame < 284,
    },
    {
      label: "SICAK / VIP",
      val: "10",
      tag: "Öncelikli",
      active: frame >= 280 && frame < 316,
    },
    {
      label: "KARA LİSTE",
      val: "0",
      tag: "Engelli",
      active: frame >= 312 && frame < 346,
    },
    {
      label: "TOPLAM KAYIT",
      val: "14",
      tag: "CRM",
      active: frame >= 342,
    },
  ];

  const barSwitchOp = interpolate(
    frame,
    [REVEAL_FRAME, REVEAL_FRAME + 14],
    [0, 1],
    CLAMP
  );

  return (
    <AbsoluteFill>
      <CustomersBackdrop accent={BRAND_CUSTOMERS.cyan} />

      <CustomersSceneHeader
        badge={COPY_CUSTOMERS.scene1.badge}
        headline={COPY_CUSTOMERS.scene1.headline}
        highlightWords={COPY_CUSTOMERS.scene1.highlightWords}
        sub={COPY_CUSTOMERS.scene1.sub}
        accent={BRAND_CUSTOMERS.cyan}
      />

      {/* Beat 1A: Scattered Records Chaos Motif (f 0..158) */}
      {frame < REVEAL_FRAME + 12 && <ScatteredRecordsStage />}

      {/* Beat 1B & 1C: Mask-Wiped Real Müşteriler Header, Actions & 4 KPI Cards */}
      {showRealScreen && (
        <div
          style={{
            position: "absolute",
            top: 442,
            left: 0,
            clipPath: `inset(0 ${revealClip}% 0 0)`,
          }}
        >
          <CustomerStage
            screen="genel"
            clip={CUSTOMER_RECTS.workspaceFull}
            width={VIDEO_CUSTOMERS.width}
            height={590}
            enterDelay={REVEAL_FRAME - 4}
            fullBleed
            accentColor={BRAND_CUSTOMERS.cyan}
            keys={[
              // Establish Müşteriler module title + first KPIs
              { f: REVEAL_FRAME - 4, r: { x: 92, y: 104, w: 800, h: 437 } },
              { f: 196, r: { x: 92, y: 104, w: 800, h: 437 } },
              // Pan across top-right action buttons & remaining KPIs
              { f: 242, r: { x: 560, y: 104, w: 790, h: 432 } },
              // Controlled panoramic pull-back across full top header + 4 KPI cards
              { f: 288, r: { x: 92, y: 104, w: 1260, h: 652 } },
              { f: 393, r: { x: 92, y: 104, w: 1260, h: 652 } },
            ]}
            highlights={[
              {
                r: CUSTOMER_RECTS.moduleHeader,
                from: REVEAL_FRAME + 8,
                to: 198,
                color: BRAND_CUSTOMERS.cyanBright,
              },
              {
                r: CUSTOMER_RECTS.topActionsGroup,
                from: 204,
                to: 252,
                color: BRAND_CUSTOMERS.cyanVivid,
              },
              {
                r: CUSTOMER_RECTS.kpiAktif,
                from: 248,
                to: 284,
                color: BRAND_CUSTOMERS.cyanBright,
                dimOutside: true,
              },
              {
                r: CUSTOMER_RECTS.kpiSicak,
                from: 280,
                to: 316,
                color: BRAND_CUSTOMERS.cyanVivid,
                dimOutside: true,
              },
              {
                r: CUSTOMER_RECTS.kpiKaraListe,
                from: 312,
                to: 346,
                color: BRAND_CUSTOMERS.coral,
                dimOutside: true,
              },
              {
                r: CUSTOMER_RECTS.kpiToplam,
                from: 342,
                to: 374,
                color: BRAND_CUSTOMERS.cyanBright,
                dimOutside: true,
              },
              {
                r: CUSTOMER_RECTS.headerAndKpis,
                from: 368,
                color: BRAND_CUSTOMERS.cyan,
              },
            ]}
          />
        </div>
      )}

      {/* Synchronized Contextual Summary Bar */}
      <BottomDetailBar
        startFrame={14}
        accent={BRAND_CUSTOMERS.cyan}
        top={1085}
      >
        {frame < REVEAL_FRAME + 8 ? (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 18,
              fontFamily: FONT_UI,
              opacity: 1 - barSwitchOp,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 1.0,
                  color: BRAND_CUSTOMERS.amber,
                }}
              >
                PARÇALANMIŞ MÜŞTERİ KAYITLARI
              </div>
              <div
                style={{
                  fontSize: 25,
                  fontWeight: 800,
                  color: BRAND_CUSTOMERS.textPrimary,
                  marginTop: 4,
                }}
              >
                Farklı Tablolardan Tek Merkeze Geçin
              </div>
            </div>
            <div
              style={{
                padding: "10px 18px",
                borderRadius: 999,
                background: BRAND_CUSTOMERS.tint,
                border: `1px solid ${BRAND_CUSTOMERS.cardBorder}`,
                fontSize: 17,
                fontWeight: 700,
                color: BRAND_CUSTOMERS.cyanBright,
                whiteSpace: "nowrap",
              }}
            >
              Tek Merkezi CRM
            </div>
          </div>
        ) : (
          <div
            style={{
              fontFamily: FONT_UI,
              display: "flex",
              flexDirection: "column",
              gap: 12,
              opacity: barSwitchOp,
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
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: 0.9,
                  color: BRAND_CUSTOMERS.cyanBright,
                }}
              >
                MÜŞTERİLER MODÜLÜ • ÖRNEK KPI ÖZETİ
              </span>
              <span
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: BRAND_CUSTOMERS.textSecondary,
                }}
              >
                İçe Aktar • Adaylara Aktar • Kara Liste • Yeni
              </span>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 12,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {kpiItems.map((item) => (
                <div
                  key={item.label}
                  style={{
                    padding: "12px 14px",
                    borderRadius: 14,
                    background: item.active
                      ? "rgba(6, 182, 212, 0.16)"
                      : "rgba(255, 255, 255, 0.03)",
                    border: `1px solid ${
                      item.active
                        ? BRAND_CUSTOMERS.cyan
                        : "rgba(255, 255, 255, 0.09)"
                    }`,
                    boxShadow: item.active
                      ? `0 0 20px ${BRAND_CUSTOMERS.glow}`
                      : undefined,
                  }}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 700,
                      letterSpacing: 0.5,
                      color: BRAND_CUSTOMERS.textSecondary,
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
                        fontSize: 28,
                        fontWeight: 800,
                        color: BRAND_CUSTOMERS.textPrimary,
                      }}
                    >
                      {item.val}
                    </span>
                    <span
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: item.active
                          ? BRAND_CUSTOMERS.cyanBright
                          : BRAND_CUSTOMERS.textSecondary,
                      }}
                    >
                      {item.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </BottomDetailBar>
    </AbsoluteFill>
  );
};

