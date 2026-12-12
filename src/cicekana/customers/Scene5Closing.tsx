import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { CustomerScreenSlice } from "./CustomerStage";
import {
  CustomersBackdrop,
  OfficialLogoPlateCustomers,
} from "./MotionTypography";
import {
  BRAND_CUSTOMERS,
  COPY_CUSTOMERS,
  CUSTOMER_RECTS,
  FONT_DISPLAY,
  FONT_UI,
} from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Scene 5 (436 frames / 14.53s | global 1394..1830): Marka ve Kapanış
 * Synced to müşteriler.mp3:
 * - local 11..202:  "Müşteri yönetiminizi satıştan sevkiyata tüm ERP operasyonunuzla aynı çatı altında buluşturun."
 * - local 212..266: "Çiçekana ERP ile tanışın;"
 * - local 277..366: "işletmenize özel canlı demoyu hemen talep edin."
 * - local 366..436: 2.33s clean static hold with official logo, slogan, and bio CTA
 */
export const Scene5Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const screensIn = spring({
    frame: frame - 4,
    fps,
    config: { damping: 24, stiffness: 135, mass: 0.9 },
  });

  const sloganP = spring({
    frame: frame - 14,
    fps,
    config: { damping: 22, stiffness: 155 },
  });

  const logoP = spring({
    frame: frame - 165,
    fps,
    config: { damping: 20, stiffness: 145, mass: 0.9 },
  });

  const finalMsgP = spring({
    frame: frame - 210,
    fps,
    config: { damping: 22, stiffness: 155 },
  });

  const ctaP = spring({
    frame: frame - 266,
    fps,
    config: { damping: 18, stiffness: 165 },
  });

  const bioP = spring({
    frame: frame - 284,
    fps,
    config: { damping: 22, stiffness: 165 },
  });

  // Both real Müşteriler screens gently recede into background depth as the official logo takes focus
  const recedeP = interpolate(frame, [110, 210], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const screensOp = interpolate(
    frame,
    [4, 24, 110, 215],
    [0, 0.88, 0.88, 0.28],
    CLAMP
  );
  const screensScale = interpolate(recedeP, [0, 1], [1, 0.92], CLAMP);

  // Breathing halo fades cleanly to 0 before static hold (>2.2s after VO ends)
  const breathFade = interpolate(frame, [320, 355], [1, 0], CLAMP);
  const auraPulse = 1 + 0.025 * Math.sin(frame / 16) * breathFade;
  const ctaGlow = interpolate(frame, [270, 315, 360], [0.22, 0.52, 0.34], CLAMP);

  return (
    <AbsoluteFill>
      <CustomersBackdrop accent={BRAND_CUSTOMERS.cyan} showAmbientUi />

      {/* Supporting Real Müşteriler Interfaces gracefully receding in upper backdrop (PII Masked) */}
      <div
        style={{
          position: "absolute",
          top: 132,
          left: 48,
          right: 48,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 18,
          opacity: screensOp,
          transform: `translateY(${interpolate(
            screensIn,
            [0, 1],
            [-24, 0],
            CLAMP
          )}px) scale(${screensScale})`,
          pointerEvents: "none",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "flex-start" }}>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                background: "rgba(4, 11, 20, 0.90)",
                border: `1px solid ${BRAND_CUSTOMERS.cyan}66`,
                fontFamily: FONT_UI,
                fontSize: 13,
                fontWeight: 700,
                color: BRAND_CUSTOMERS.cyanBright,
                letterSpacing: 0.6,
              }}
            >
              Genel Bilgiler & Skor
            </span>
          </div>
          <CustomerScreenSlice
            screen="genel"
            rect={CUSTOMER_RECTS.workspaceCleanBottom}
            width={483}
            height={254}
            enterFrame={4}
            accentColor={BRAND_CUSTOMERS.cyan}
          />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
          <div style={{ display: "flex", justifyContent: "flex-end" }}>
            <span
              style={{
                padding: "4px 12px",
                borderRadius: 999,
                background: "rgba(4, 11, 20, 0.90)",
                border: `1px solid ${BRAND_CUSTOMERS.cyanVivid}66`,
                fontFamily: FONT_UI,
                fontSize: 13,
                fontWeight: 700,
                color: BRAND_CUSTOMERS.cyanBright,
                letterSpacing: 0.6,
              }}
            >
              İlişkili Kişiler
            </span>
          </div>
          <CustomerScreenSlice
            screen="iliskili"
            rect={CUSTOMER_RECTS.workspaceCleanBottom}
            width={483}
            height={254}
            enterFrame={10}
            accentColor={BRAND_CUSTOMERS.cyanVivid}
          />
        </div>
      </div>

      {/* Main Focal Stack: Official Logo -> Slogan -> Final Message -> CTA -> Bio Link Cue */}
      <div
        style={{
          position: "absolute",
          top: 520,
          left: 52,
          right: 52,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Official Çiçekana ERP Logo Plate (unmodified colors & proportions) */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 720,
              height: 360,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, rgba(0, 194, 209, 0.14) 48%, transparent 72%)",
              filter: "blur(44px)",
              transform: `scale(${logoP * auraPulse})`,
              opacity: logoP,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              transform: `translateY(${interpolate(
                logoP,
                [0, 1],
                [32, 0],
                CLAMP
              )}px) scale(${interpolate(logoP, [0, 1], [0.92, 1], CLAMP)})`,
              opacity: interpolate(logoP, [0, 0.35], [0, 1], CLAMP),
            }}
          >
            <OfficialLogoPlateCustomers
              width={580}
              plateWidth={740}
              plateHeight={280}
              sheenStart={198}
            />
          </div>
        </div>

        {/* Brand Eyebrow */}
        <div
          style={{
            marginTop: 34,
            fontFamily: FONT_UI,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: 3.4,
            color: BRAND_CUSTOMERS.cyanBright,
            opacity: interpolate(sloganP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(
              sloganP,
              [0, 1],
              [14, 0],
              CLAMP
            )}px)`,
          }}
        >
          {COPY_CUSTOMERS.scene5.brandLabel}
        </div>

        {/* Main Slogan */}
        <div
          style={{
            marginTop: 12,
            fontFamily: FONT_DISPLAY,
            fontSize: 52,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -1.0,
            color: BRAND_CUSTOMERS.textPrimary,
            textAlign: "center",
            whiteSpace: "pre-line",
            opacity: interpolate(sloganP, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(
              sloganP,
              [0, 1],
              [22, 0],
              CLAMP
            )}px)`,
          }}
        >
          {COPY_CUSTOMERS.scene5.slogan}
        </div>

        {/* Final Message */}
        <div
          style={{
            marginTop: 22,
            maxWidth: 820,
            fontFamily: FONT_UI,
            fontSize: 25,
            fontWeight: 600,
            lineHeight: 1.38,
            color: BRAND_CUSTOMERS.textSoft,
            textAlign: "center",
            opacity: interpolate(finalMsgP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(
              finalMsgP,
              [0, 1],
              [16, 0],
              CLAMP
            )}px)`,
          }}
        >
          {COPY_CUSTOMERS.scene5.finalMessage}
        </div>

        {/* Primary CTA Capsule */}
        <div
          style={{
            marginTop: 36,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "24px 42px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${BRAND_CUSTOMERS.turquoiseStart} 0%, ${BRAND_CUSTOMERS.turquoiseEnd} 100%)`,
            border: "1.5px solid rgba(255, 255, 255, 0.42)",
            boxShadow: `0 22px 56px rgba(6, 182, 212, ${ctaGlow}), 0 0 32px rgba(8, 145, 178, 0.30)`,
            opacity: interpolate(ctaP, [0, 0.35], [0, 1], CLAMP),
            transform: `scale(${interpolate(
              ctaP,
              [0, 1],
              [0.9, 1],
              CLAMP
            )}) translateY(${interpolate(ctaP, [0, 1], [18, 0], CLAMP)}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_UI,
              fontSize: 28,
              fontWeight: 800,
              color: BRAND_CUSTOMERS.studioWhite,
              letterSpacing: -0.2,
            }}
          >
            {COPY_CUSTOMERS.scene5.cta}
          </span>
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>

        {/* Supporting Bio Link Callout (Instagram profile bio, zero invented URL) */}
        <div
          style={{
            marginTop: 22,
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "12px 26px",
            borderRadius: 999,
            background: "rgba(10, 29, 46, 0.88)",
            border: `1px solid ${BRAND_CUSTOMERS.cardBorder}`,
            boxShadow: `0 12px 32px rgba(0, 0, 0, 0.4), 0 0 20px ${BRAND_CUSTOMERS.glow}`,
            opacity: interpolate(bioP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(
              bioP,
              [0, 1],
              [14, 0],
              CLAMP
            )}px)`,
          }}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke={BRAND_CUSTOMERS.cyanBright}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <span
            style={{
              fontFamily: FONT_UI,
              fontSize: 22,
              fontWeight: 700,
              color: BRAND_CUSTOMERS.cyanBright,
              letterSpacing: 0.2,
            }}
          >
            {COPY_CUSTOMERS.scene5.ctaSub}
          </span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

