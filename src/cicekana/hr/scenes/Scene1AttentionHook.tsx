import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  HrBackdrop,
  HrSceneHeader,
  ReelsSafeDetailBar,
} from "../MotionTypography";
import { BRAND_HR, COPY_HR, FONT_UI, VIDEO_HR } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const CARD_LAYOUT = [
  { dx: -14, dy: -12, rot: -2.0, activeFrom: 8, activeTo: 58, channel: "E-posta Kutusu" },
  { dx: 16, dy: -8, rot: 1.8, activeFrom: 66, activeTo: 108, channel: "Sohbet / Mesaj" },
  { dx: -12, dy: 12, rot: 1.4, activeFrom: 102, activeTo: 142, channel: "Excel Tablosu" },
  { dx: 14, dy: 10, rot: -1.6, activeFrom: 136, activeTo: 192, channel: "Ayrı Talepler" },
] as const;

/**
 * Scene 1 (207 frames / 6.90s | global 0..207): Dikkat Çekici Giriş
 * Synced to insankaynakları.mp3:
 * - f 8..56:   "İş başvuruları bir yerde,"
 * - f 63..194: "çalışanların izin, avans ve donanım talepleri bambaşka kanallarda..."
 */
export const Scene1AttentionHook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle inward magnetization right before transitioning into Scene 2's central ERP hub
  const converge = interpolate(frame, [168, 205], [0, 1], CLAMP);
  const pullFactor = 1 - converge;

  return (
    <AbsoluteFill>
      <HrBackdrop accent={BRAND_HR.cyan} />

      <HrSceneHeader
        badge={COPY_HR.scene1.badge}
        headline={COPY_HR.scene1.headline}
        highlightWords={COPY_HR.scene1.highlightWords}
        sub={COPY_HR.scene1.sub}
        accent={BRAND_HR.cyan}
      />

      {/* Minimal scattered abstract process cards representing fragmented HR channels */}
      <div
        style={{
          position: "absolute",
          top: 454,
          left: VIDEO_HR.safeSide,
          right: VIDEO_HR.safeRightLower,
          height: 560,
          borderRadius: 24,
          background:
            "linear-gradient(165deg, rgba(10, 29, 46, 0.72) 0%, rgba(4, 11, 20, 0.92) 100%)",
          border: `1px solid ${BRAND_HR.cardBorder}`,
          boxShadow: `0 28px 76px rgba(0, 0, 0, 0.7), 0 0 38px ${BRAND_HR.glow}`,
          padding: 28,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          transform: `scale(${interpolate(converge, [0, 1], [1, 0.96], CLAMP)})`,
        }}
      >
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
            flex: 1,
          }}
        >
          {COPY_HR.scene1.scatteredCards.map((card, idx) => {
            const layout = CARD_LAYOUT[idx];
            const enterP = spring({
              frame: frame - (4 + idx * 6),
              fps,
              config: { damping: 18, stiffness: 185, mass: 0.78 },
            });
            const isSpeaking =
              frame >= layout.activeFrom && frame <= layout.activeTo;
            const driftY = Math.sin(frame / 16 + idx * 1.5) * 5;
            const tx = layout.dx * pullFactor;
            const ty =
              (layout.dy + driftY) * pullFactor +
              interpolate(enterP, [0, 1], [28, 0], CLAMP);
            const rot = layout.rot * pullFactor;

            const accentColor =
              card.accent === "amber" ? BRAND_HR.amber : BRAND_HR.coral;
            const accentSoft =
              card.accent === "amber" ? BRAND_HR.amberSoft : BRAND_HR.coralSoft;

            return (
              <div
                key={card.title}
                style={{
                  borderRadius: 18,
                  padding: "22px 22px",
                  background: isSpeaking
                    ? "rgba(6, 182, 212, 0.14)"
                    : "rgba(10, 29, 46, 0.74)",
                  border: `1.5px solid ${
                    isSpeaking ? BRAND_HR.cyan : `${accentColor}52`
                  }`,
                  boxShadow: isSpeaking
                    ? `0 16px 36px rgba(0,0,0,0.45), 0 0 26px ${BRAND_HR.glow}`
                    : "0 14px 32px rgba(0, 0, 0, 0.4)",
                  transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${rot}deg) scale(${interpolate(
                    enterP,
                    [0, 1],
                    [0.9, 1],
                    CLAMP
                  )})`,
                  opacity: interpolate(enterP, [0, 0.35], [0, 1], CLAMP),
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
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      fontSize: 28,
                      fontWeight: 800,
                      letterSpacing: -0.5,
                      color: BRAND_HR.textPrimary,
                    }}
                  >
                    {card.title}
                  </span>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      fontSize: 12,
                      fontWeight: 700,
                      background: isSpeaking ? BRAND_HR.tint : accentSoft,
                      color: isSpeaking ? BRAND_HR.cyanBright : accentColor,
                      border: `1px solid ${
                        isSpeaking ? BRAND_HR.cyan : `${accentColor}44`
                      }`,
                      whiteSpace: "nowrap",
                    }}
                  >
                    {card.tag}
                  </span>
                </div>

                {/* Minimal abstract channel placeholder bars */}
                <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      padding: "9px 12px",
                      borderRadius: 10,
                      background: "rgba(4, 11, 20, 0.72)",
                      border: "1px solid rgba(255, 255, 255, 0.06)",
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 600,
                        color: BRAND_HR.textSecondary,
                      }}
                    >
                      {layout.channel}
                    </span>
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 800,
                        color: isSpeaking ? BRAND_HR.cyanBright : accentColor,
                      }}
                    >
                      •••
                    </span>
                  </div>
                  <div
                    style={{
                      height: 8,
                      width: idx % 2 === 0 ? "72%" : "58%",
                      borderRadius: 999,
                      background: "rgba(148, 163, 184, 0.22)",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Fragmented status footer inside stage */}
        <div
          style={{
            marginTop: 18,
            alignSelf: "center",
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 20px",
            borderRadius: 999,
            background: "rgba(251, 113, 133, 0.12)",
            border: "1px solid rgba(251, 113, 133, 0.35)",
            fontFamily: FONT_UI,
            fontSize: 15,
            fontWeight: 700,
            color: "#FDA4AF",
          }}
        >
          <span>Her Talep Ayrı Kanalda Takip Edildiğinde Süreç Yavaşlar</span>
        </div>
      </div>

      {/* Reels-safe contextual summary strip */}
      <ReelsSafeDetailBar startFrame={12} accent={BRAND_HR.cyan} top={1054}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            fontFamily: FONT_UI,
          }}
        >
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 700,
                letterSpacing: 0.9,
                color: BRAND_HR.cyanBright,
              }}
            >
              DAĞINIK SÜREÇLERE ÇÖZÜM
            </div>
            <div
              style={{
                fontSize: 23,
                fontWeight: 800,
                color: BRAND_HR.textPrimary,
                marginTop: 4,
              }}
            >
              Başvurular ve Personel Talepleri Tek Çatıda
            </div>
          </div>
          <div
            style={{
              padding: "10px 16px",
              borderRadius: 999,
              background: BRAND_HR.tint,
              border: `1px solid ${BRAND_HR.cardBorder}`,
              fontSize: 15,
              fontWeight: 700,
              color: BRAND_HR.cyanBright,
              whiteSpace: "nowrap",
            }}
          >
            Çiçekana ERP
          </div>
        </div>
      </ReelsSafeDetailBar>
    </AbsoluteFill>
  );
};

