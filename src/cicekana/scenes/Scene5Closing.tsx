import React from "react";
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, CTA, DURATIONS, SCREENS, TEXTS } from "../content";
import { ScreenCamera } from "../ScreenCamera";
import { BrowserCard, Caption, CARD, Headline, OfficialLogo } from "../ui";

// 15–18 sn · Satın Alma: Önerilen sipariş + "Sipariş Aç" → resmî logo ve CTA alanı
const PANEL_IN = 40;
const LOGO_W = 760;

export const Scene5Closing: React.FC = () => {
  const t = TEXTS.scene5;
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const panel = interpolate(frame, [PANEL_IN, PANEL_IN + 16], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.65, 0, 0.35, 1),
  });
  const cardP = spring({ frame: frame - PANEL_IN - 8, fps, config: { damping: 200 } });
  const lineP = interpolate(frame, [PANEL_IN + 18, PANEL_IN + 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const ctaP = spring({ frame: frame - PANEL_IN - 20, fps, config: { damping: 16, stiffness: 140 } });

  return (
    <AbsoluteFill>
      <AbsoluteFill style={{ transform: `scale(${1 - panel * 0.06})`, opacity: 1 - panel * 0.6 }}>
        <Headline kicker={t.kicker} text={t.headline} />
        <BrowserCard title="Akıllı Satın Alma">
          <ScreenCamera
            src={SCREENS.satinAlma}
            width={CARD.w}
            height={CARD.h}
            clip={{ x: 90, y: 100, w: 1255, h: 605 }}
            keys={[
              { f: 0, r: { x: 560, y: 600, w: 780, h: 130 } },
              { f: 32, r: { x: 900, y: 625, w: 440, h: 95 } },
              { f: 90, r: { x: 910, y: 628, w: 425, h: 90 } },
            ]}
            highlights={[
              { r: { x: 1018, y: 662, w: 70, h: 22 }, from: 8 },
              { r: { x: 1216, y: 650, w: 103, h: 46 }, from: 22 },
            ]}
          />
        </BrowserCard>
        <Caption text={t.caption} delay={14} />
      </AbsoluteFill>

      {/* Kapanış: yeşil zemin + beyaz logo kartı (logo PNG'si beyaz zeminlidir) */}
      <AbsoluteFill
        style={{
          background: BRAND.green,
          clipPath: `inset(${(1 - panel) * 100}% 0 0 0 round ${(1 - panel) * 60}px)`,
          fontFamily: BRAND.font,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            padding: "80px 60px",
            borderRadius: 40,
            background: "#FEFDFF", // logo PNG zemin rengiyle birebir (kenar çizgisi oluşmasın)
            boxShadow: "0 40px 100px rgba(0,0,0,0.25)",
            transform: `translateY(${(1 - cardP) * 60}px) scale(${0.92 + 0.08 * cardP})`,
            opacity: cardP,
          }}
        >
          <OfficialLogo width={LOGO_W} />
        </div>
        <div
          style={{
            marginTop: 56,
            width: 160 * lineP,
            height: 8,
            borderRadius: 4,
            background: BRAND.yellow,
          }}
        />
        {/* Düzenlenebilir CTA alanı – content.ts › CTA. Boşsa gösterilmez. */}
        <div style={{ minHeight: 260, display: "flex", flexDirection: "column", alignItems: "center" }}>
          {CTA.tagline ? (
            <div style={{ marginTop: 40, fontSize: 40, color: "rgba(255,255,255,0.85)", opacity: ctaP }}>
              {CTA.tagline}
            </div>
          ) : null}
          {CTA.ctaText ? (
            <div
              style={{
                marginTop: 50,
                padding: "30px 56px",
                borderRadius: 999,
                background: BRAND.yellow,
                color: BRAND.green,
                fontSize: 46,
                fontWeight: 800,
                transform: `scale(${0.85 + 0.15 * ctaP})`,
                opacity: Math.min(1, ctaP * 1.5),
              }}
            >
              {CTA.ctaText}
            </div>
          ) : null}
          {CTA.ctaSub ? (
            <div style={{ marginTop: 30, fontSize: 34, color: BRAND.white, opacity: ctaP }}>{CTA.ctaSub}</div>
          ) : null}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const SCENE5_PANEL_IN = PANEL_IN;
export const SCENE5_DURATION = DURATIONS.scene5;
