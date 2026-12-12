import React from "react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { DeviceMockup3D } from "../DeviceMockup3D";
import { KineticBadge, KineticTitle } from "../KineticText";
import { BRAND, LOGO, SCREENS, TEXTS } from "../theme";

export const Scene5Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Part 1: Brief look at "Sipariş Aç" (frames 0 to 36)
  // Part 2: Final Brand Closing Stage (frames 36 to 90)
  const closingTransition = interpolate(frame, [34, 46], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Final Logo entrance spring
  const logoSpring = spring({
    frame: frame - 38,
    fps,
    config: { damping: 14, stiffness: 140 },
  });

  // Final CTA button spring
  const ctaSpring = spring({
    frame: frame - 48,
    fps,
    config: { damping: 12, stiffness: 160 },
  });

  const logoCropScale = 720 / LOGO.crop.w;

  return (
    <AbsoluteFill style={{ overflow: "hidden" }}>
      {/* ================= PART 1: AKILLI SATIN ALMA OVERVIEW ================= */}
      <AbsoluteFill
        style={{
          opacity: 1 - closingTransition,
          transform: `scale(${1 - closingTransition * 0.1})`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Top Header */}
        <div
          style={{
            position: "absolute",
            top: 140,
            left: 70,
            right: 70,
            zIndex: 20,
            display: "flex",
            flexDirection: "column",
            gap: 16,
          }}
        >
          <KineticBadge
            text={TEXTS.scene5.badge}
            startFrame={2}
            color={BRAND.electricBlue}
            bg="rgba(19, 124, 252, 0.12)"
          />

          <KineticTitle
            text="OTOMATİK&#10;SİPARİŞ ÖNERİSİ"
            startFrame={6}
            highlightWords={["OTOMATİK", "ÖNERİSİ"]}
            accentColor={BRAND.electricBlue}
            fontSize={76}
            staggerFrames={5}
          />
        </div>

        {/* 3D Laptop Stage */}
        <div
          style={{
            position: "absolute",
            top: 600,
            left: 0,
            right: 0,
            display: "flex",
            justifyContent: "center",
            zIndex: 10,
          }}
        >
          <DeviceMockup3D
            screenshotSrc={SCREENS.satinAlma}
            width={920}
            transform={{
              translateX: 0,
              translateY: 0,
              rotateX: 12,
              rotateY: 8,
              scale: 1.02,
            }}
            camera={{
              x: 920,
              y: 640,
              zoom: 1.45,
            }}
          />
        </div>
      </AbsoluteFill>

      {/* ================= PART 2: GRAND LOGO & BIO CTA FINALE ================= */}
      <AbsoluteFill
        style={{
          opacity: closingTransition,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "0 60px",
          background: "radial-gradient(circle at 50% 45%, #0A1C3D 0%, #001239 60%, #030816 100%)",
          zIndex: 30,
        }}
      >
        {/* Ambient Glow */}
        <div
          style={{
            position: "absolute",
            width: 700,
            height: 700,
            borderRadius: "50%",
            background: BRAND.cyanGlow,
            filter: "blur(90px)",
            pointerEvents: "none",
          }}
        />

        {/* Resmî Çiçekana ERP Logo Kartı */}
        <div
          style={{
            position: "relative",
            width: 780,
            height: 380,
            borderRadius: 36,
            background: BRAND.canvasWhite, // Orijinal logo beyaz arka planı ile birebir
            boxShadow: `
              0 30px 80px -15px rgba(0, 0, 0, 0.6),
              0 0 0 2px rgba(255, 255, 255, 0.4),
              0 0 50px -10px ${BRAND.cyanGlow}
            `,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            transform: `scale(${0.85 + 0.15 * logoSpring}) translateY(${(1 - logoSpring) * 40}px)`,
            opacity: logoSpring,
          }}
        >
          {/* Logo Crop (Orijinal oranlar %100 korunur) */}
          <div
            style={{
              position: "relative",
              width: 720,
              height: LOGO.crop.h * logoCropScale,
              overflow: "hidden",
            }}
          >
            <Img
              src={staticFile(LOGO.src)}
              style={{
                position: "absolute",
                left: -LOGO.crop.x * logoCropScale,
                top: -LOGO.crop.y * logoCropScale,
                width: LOGO.width * logoCropScale,
                height: LOGO.height * logoCropScale,
                display: "block",
              }}
            />
          </div>
        </div>

        {/* Brand Tagline */}
        <div
          style={{
            marginTop: 50,
            fontFamily: BRAND.fontFamily,
            fontSize: 48,
            fontWeight: 800,
            color: "#FFFFFF",
            letterSpacing: -0.5,
            textAlign: "center",
            transform: `translateY(${(1 - logoSpring) * 20}px)`,
            opacity: logoSpring,
          }}
        >
          {TEXTS.scene5.ctaMain}
        </div>

        {/* Bio Link CTA Button */}
        <div
          style={{
            marginTop: 40,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "24px 44px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${BRAND.electricBlue} 0%, #2563EB 100%)`,
            border: `2px solid rgba(255, 255, 255, 0.3)`,
            boxShadow: `0 20px 50px -10px ${BRAND.electricBlue}80`,
            transform: `scale(${0.85 + 0.15 * ctaSpring})`,
            opacity: ctaSpring,
          }}
        >
          <span
            style={{
              fontFamily: BRAND.fontFamily,
              fontSize: 34,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: 0.5,
            }}
          >
            {TEXTS.scene5.ctaSub}
          </span>
          <svg
            width="32"
            height="32"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

