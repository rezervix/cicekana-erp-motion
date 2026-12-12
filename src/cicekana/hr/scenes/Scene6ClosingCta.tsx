import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { HrScreenSlice } from "../HrStage";
import { HrBackdrop, OfficialLogoPlateHr } from "../MotionTypography";
import {
  BRAND_HR,
  COPY_HR,
  FONT_DISPLAY,
  FONT_UI,
  HR_RECTS,
} from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Scene 6 (202 frames / 6.73s | global 1394..1596): Logo ve CTA
 * Synced to insankaynakları.mp3:
 * - local 12..66:   "Çiçekana ERP'yi keşfedin."
 * - local 74..139:  "Detaylar biyografideki bağlantıda."
 * - local 139..202: ~2.1s calm, crystal-readable closing hold with logo & CTA
 */
export const Scene6ClosingCta: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Supporting real screens gently recede backward into deep navy depth
  const recede = interpolate(frame, [6, 54], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const screensOp = interpolate(frame, [0, 16, 62], [0.76, 0.62, 0.22], CLAMP);
  const screensScale = interpolate(recede, [0, 1], [1, 0.91], CLAMP);
  const screensY = interpolate(recede, [0, 1], [0, -22], CLAMP);

  const logoP = spring({
    frame: frame - 10,
    fps,
    config: { damping: 20, stiffness: 145, mass: 0.9 },
  });

  const labelP = spring({
    frame: frame - 20,
    fps,
    config: { damping: 22, stiffness: 165 },
  });

  const headP = spring({
    frame: frame - 26,
    fps,
    config: { damping: 22, stiffness: 155 },
  });

  const ctaP = spring({
    frame: frame - 70,
    fps,
    config: { damping: 18, stiffness: 165 },
  });

  // Gentle aura settles smoothly to 0 motion before the final ~2s static hold
  const breathFade = interpolate(frame, [120, 148], [1, 0], CLAMP);
  const auraPulse = 1 + 0.025 * Math.sin(frame / 14) * breathFade;
  const ctaGlow = interpolate(frame, [72, 108, 145], [0.22, 0.50, 0.34], CLAMP);

  return (
    <AbsoluteFill>
      <HrBackdrop accent={BRAND_HR.cyan} />

      {/* Both real ERP modules gracefully receding in the upper background */}
      <div
        style={{
          position: "absolute",
          top: 156,
          left: 44,
          right: 88,
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 16,
          opacity: screensOp,
          transform: `translateY(${screensY}px) scale(${screensScale})`,
          pointerEvents: "none",
        }}
      >
        <HrScreenSlice
          screen="ik"
          rect={HR_RECTS.ikWorkspaceClean}
          width={466}
          height={218}
          enterFrame={0}
          accentColor={BRAND_HR.cyan}
        />
        <HrScreenSlice
          screen="ptm"
          rect={HR_RECTS.ptmWorkspaceCleanUpper}
          width={466}
          height={218}
          enterFrame={4}
          accentColor={BRAND_HR.cyanVivid}
        />
      </div>

      {/* Main Focal Stack centered cleanly inside Instagram/Facebook Reels safe area */}
      <div
        style={{
          position: "absolute",
          top: 448,
          left: 48,
          right: 68,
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
                [30, 0],
                CLAMP
              )}px) scale(${interpolate(logoP, [0, 1], [0.92, 1], CLAMP)})`,
              opacity: interpolate(logoP, [0, 0.35], [0, 1], CLAMP),
            }}
          >
            <OfficialLogoPlateHr
              width={580}
              plateWidth={740}
              plateHeight={280}
              sheenStart={22}
            />
          </div>
        </div>

        {/* Brand Eyebrow */}
        <div
          style={{
            marginTop: 42,
            fontFamily: FONT_UI,
            fontSize: 19,
            fontWeight: 800,
            letterSpacing: 3.4,
            color: BRAND_HR.cyanBright,
            opacity: interpolate(labelP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(
              labelP,
              [0, 1],
              [14, 0],
              CLAMP
            )}px)`,
          }}
        >
          {COPY_HR.scene6.brandLabel}
        </div>

        {/* Main Closing Headline */}
        <div
          style={{
            marginTop: 16,
            fontFamily: FONT_DISPLAY,
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1.15,
            letterSpacing: -1.1,
            color: BRAND_HR.textPrimary,
            textAlign: "center",
            whiteSpace: "pre-line",
            opacity: interpolate(headP, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(
              headP,
              [0, 1],
              [22, 0],
              CLAMP
            )}px)`,
          }}
        >
          {COPY_HR.scene6.closingHeadline}
        </div>

        {/* Primary CTA Capsule ("Detaylar biyografideki bağlantıda.") */}
        <div
          style={{
            marginTop: 44,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "24px 40px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${BRAND_HR.gradientStart} 0%, ${BRAND_HR.gradientEnd} 100%)`,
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
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
            <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
          </svg>
          <span
            style={{
              fontFamily: FONT_UI,
              fontSize: 26,
              fontWeight: 800,
              color: BRAND_HR.studioWhite,
              letterSpacing: -0.2,
            }}
          >
            {COPY_HR.scene6.cta}
          </span>
        </div>

        {/* Clean supporting sub-label */}
        <div
          style={{
            marginTop: 22,
            padding: "10px 24px",
            borderRadius: 999,
            background: "rgba(10, 29, 46, 0.86)",
            border: `1px solid ${BRAND_HR.cardBorder}`,
            fontFamily: FONT_UI,
            fontSize: 18,
            fontWeight: 700,
            color: BRAND_HR.cyanBright,
            opacity: interpolate(ctaP, [0.2, 0.7], [0, 1], CLAMP),
          }}
        >
          İnsan Kaynakları & Personel Talep Yönetimi
        </div>
      </div>
    </AbsoluteFill>
  );
};

