import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { StudioBackdrop2D } from "../KineticUI";
import { BRAND, COPY_V4, FONT_DISPLAY, FONT_UI, OFFICIAL_LOGO } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Scene6Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ringSpring = spring({
    frame: frame - 2,
    fps,
    config: { damping: 20, stiffness: 120, mass: 1 },
  });

  const plateSpring = spring({
    frame: frame - 10,
    fps,
    config: { damping: 18, stiffness: 150, mass: 0.9 },
  });

  const textSpring = spring({
    frame: frame - 24,
    fps,
    config: { damping: 22, stiffness: 170 },
  });

  const ctaSpring = spring({
    frame: frame - 34,
    fps,
    config: { damping: 20, stiffness: 180 },
  });

  // Gentle breathing aura pulse
  const haloPulse = 1 + 0.03 * Math.sin(frame / 14);
  // Specular sweep across the white plaque
  const sheenPos = interpolate(frame, [16, 70], [-140, 140], CLAMP);

  // Preserve 100% original aspect ratio of OFFICIAL_LOGO.crop (1228 x 442)
  const logoDisplayW = 660;
  const logoScale = logoDisplayW / OFFICIAL_LOGO.crop.w;
  const logoDisplayH = Math.round(OFFICIAL_LOGO.crop.h * logoScale);

  const plateW = 820;
  const plateH = 370;

  return (
    <AbsoluteFill>
      <StudioBackdrop2D variant="dark" />

      {/* Center Stage Composition (Balanced vertically within Reels safe-zone) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "210px 68px 250px",
        }}
      >
        {/* Glowing Halo Stage + Beveled Studio Plaque */}
        <div
          style={{
            position: "relative",
            width: plateW,
            height: 620,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Outer Volumetric Aura */}
          <div
            style={{
              position: "absolute",
              width: 640,
              height: 640,
              borderRadius: "50%",
              background: `radial-gradient(circle, rgba(23,125,249,0.42) 0%, rgba(38,142,246,0.16) 45%, transparent 72%)`,
              filter: "blur(36px)",
              transform: `scale(${ringSpring * haloPulse})`,
              opacity: ringSpring,
              pointerEvents: "none",
            }}
          />

          {/* Crisp Neon Ring Arc */}
          <div
            style={{
              position: "absolute",
              width: 590,
              height: 590,
              borderRadius: "50%",
              border: `6px solid rgba(56, 189, 248, 0.85)`,
              boxShadow: `0 0 42px ${BRAND.azureBright}, inset 0 0 36px ${BRAND.azure}`,
              transform: `scale(${0.75 + 0.25 * ringSpring})`,
              opacity: ringSpring * 0.92,
              pointerEvents: "none",
            }}
          />

          {/* Chamfered Studio White Plaque matching logo #FEFEFE seamlessly */}
          <div
            style={{
              position: "relative",
              width: plateW,
              height: plateH,
              borderRadius: 42,
              background: BRAND.studioWhite,
              boxShadow: `
                0 34px 90px -12px rgba(2, 10, 24, 0.78),
                0 0 0 3px rgba(203, 228, 255, 0.52),
                0 0 48px rgba(23, 125, 249, 0.32),
                inset 0 -8px 20px rgba(7, 37, 74, 0.06)
              `,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              overflow: "hidden",
              transform: `scale(${0.86 + 0.14 * plateSpring}) translateY(${(1 - plateSpring) * 44}px)`,
              opacity: interpolate(plateSpring, [0, 0.3], [0, 1], CLAMP),
            }}
          >
            {/* Subtle Bevel Specular Highlight */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(112deg, transparent ${sheenPos - 25}%, rgba(255,255,255,0.65) ${sheenPos}%, transparent ${sheenPos + 25}%)`,
                pointerEvents: "none",
              }}
            />

            {/* Official Logo (Zero stretch, zero redesign, exact crop margins) */}
            <div
              style={{
                position: "relative",
                width: logoDisplayW,
                height: logoDisplayH,
                overflow: "hidden",
              }}
            >
              <Img
                src={staticFile(OFFICIAL_LOGO.src)}
                style={{
                  position: "absolute",
                  left: -OFFICIAL_LOGO.crop.x * logoScale,
                  top: -OFFICIAL_LOGO.crop.y * logoScale,
                  width: OFFICIAL_LOGO.width * logoScale,
                  height: OFFICIAL_LOGO.height * logoScale,
                  display: "block",
                }}
              />
            </div>
          </div>
        </div>

        {/* Brand Positioning Headline */}
        <div
          style={{
            marginTop: 22,
            fontFamily: FONT_DISPLAY,
            fontSize: 44,
            fontWeight: 800,
            letterSpacing: -0.9,
            color: BRAND.studioWhite,
            textAlign: "center",
            lineHeight: 1.2,
            transform: `translateY(${(1 - textSpring) * 28}px)`,
            opacity: textSpring,
          }}
        >
          {COPY_V4.scene6.ctaMain}
        </div>

        {/* Luminous Pill CTA Capsule */}
        <div
          style={{
            marginTop: 34,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "22px 44px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${BRAND.azure} 0%, ${BRAND.azureBright} 100%)`,
            border: "2px solid rgba(255, 255, 255, 0.42)",
            boxShadow: `0 22px 54px -8px rgba(23, 125, 249, 0.68), 0 0 28px rgba(56, 189, 248, 0.42)`,
            transform: `scale(${0.86 + 0.14 * ctaSpring}) translateY(${(1 - ctaSpring) * 20}px)`,
            opacity: interpolate(ctaSpring, [0, 0.35], [0, 1], CLAMP),
          }}
        >
          <span
            style={{
              fontFamily: FONT_UI,
              fontSize: 30,
              fontWeight: 700,
              letterSpacing: -0.2,
              color: BRAND.studioWhite,
            }}
          >
            {COPY_V4.scene6.ctaSub}
          </span>
          <svg
            width="28"
            height="28"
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
