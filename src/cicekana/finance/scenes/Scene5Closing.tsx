import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  FinanceBackdrop,
  OfficialLogoPlateFinance,
} from "../MotionTypography";
import {
  BRAND_FINANCE,
  COPY_FINANCE,
  FONT_DISPLAY,
  FONT_UI,
} from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Scene 5 (228 frames / 7.60s | global 1212..1440): Marka ve Canlı Demo Çağrısı
 * Synced to finans.mp3:
 * - local 15..67:   "Çiçekana ERP ile tanışın." -> Official Logo reveal
 * - local 74..167:  "İşletmenize özel canlı demoyu hemen talep edin." -> Main Slogan + Live Demo CTA
 * - local 167..228: 2.03 seconds static hold with zero motion distraction for crystal reading
 */
export const Scene5Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const logoP = spring({
    frame: frame - 6,
    fps,
    config: { damping: 20, stiffness: 145, mass: 0.9 },
  });

  const labelP = spring({
    frame: frame - 22,
    fps,
    config: { damping: 22, stiffness: 165 },
  });

  const headP = spring({
    frame: frame - 32,
    fps,
    config: { damping: 22, stiffness: 155 },
  });

  const ctaP = spring({
    frame: frame - 56,
    fps,
    config: { damping: 18, stiffness: 165 },
  });

  // Subtle ambient halo breathe settling smoothly into static readability before final hold
  const breathFade = interpolate(frame, [140, 175], [1, 0], CLAMP);
  const auraPulse = 1 + 0.025 * Math.sin(frame / 16) * breathFade;
  const ctaGlow = interpolate(frame, [66, 95, 165], [0.25, 0.55, 0.35], CLAMP);

  return (
    <AbsoluteFill>
      <FinanceBackdrop accent={BRAND_FINANCE.turquoise} showAmbientUi />

      <div
        style={{
          position: "absolute",
          top: 210,
          left: 56,
          right: 56,
          bottom: 240,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Official Çiçekana ERP Logo with soft corporate halo */}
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
              width: 700,
              height: 390,
              borderRadius: "50%",
              background:
                "radial-gradient(circle, rgba(6, 182, 212, 0.25) 0%, rgba(23, 125, 249, 0.16) 46%, transparent 72%)",
              filter: "blur(44px)",
              transform: `scale(${logoP * auraPulse})`,
              opacity: logoP,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              transform: `translateY(${interpolate(logoP, [0, 1], [32, 0], CLAMP)}px) scale(${interpolate(logoP, [0, 1], [0.92, 1], CLAMP)})`,
              opacity: interpolate(logoP, [0, 0.35], [0, 1], CLAMP),
            }}
          >
            <OfficialLogoPlateFinance
              width={600}
              plateWidth={760}
              plateHeight={300}
            />
          </div>
        </div>

        {/* Brand Eyebrow */}
        <div
          style={{
            marginTop: 50,
            fontFamily: FONT_UI,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 3.4,
            color: BRAND_FINANCE.turquoiseBright,
            opacity: interpolate(labelP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(labelP, [0, 1], [14, 0], CLAMP)}px)`,
          }}
        >
          {COPY_FINANCE.scene5.brandLabel}
        </div>

        {/* Main Slogan */}
        <div
          style={{
            marginTop: 16,
            fontFamily: FONT_DISPLAY,
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -1.1,
            color: BRAND_FINANCE.textPrimary,
            textAlign: "center",
            whiteSpace: "pre-line",
            opacity: interpolate(headP, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(headP, [0, 1], [22, 0], CLAMP)}px)`,
          }}
        >
          {COPY_FINANCE.scene5.headline}
        </div>

        {/* Live Demo CTA Capsule */}
        <div
          style={{
            marginTop: 48,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "25px 40px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${BRAND_FINANCE.ctaStart} 0%, ${BRAND_FINANCE.ctaEnd} 100%)`,
            border: "1.5px solid rgba(255, 255, 255, 0.42)",
            boxShadow: `0 22px 56px rgba(6, 182, 212, ${ctaGlow}), 0 0 32px rgba(8, 145, 178, 0.30)`,
            opacity: interpolate(ctaP, [0, 0.35], [0, 1], CLAMP),
            transform: `scale(${interpolate(ctaP, [0, 1], [0.9, 1], CLAMP)}) translateY(${interpolate(ctaP, [0, 1], [18, 0], CLAMP)}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_UI,
              fontSize: 27,
              fontWeight: 800,
              color: BRAND_FINANCE.studioWhite,
              letterSpacing: -0.2,
            }}
          >
            {COPY_FINANCE.scene5.cta}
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
      </div>
    </AbsoluteFill>
  );
};

