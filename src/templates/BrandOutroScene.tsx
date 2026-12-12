import React from "react";
import { ArrowRight, Globe } from "lucide-react";
import { AbsoluteFill, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { BackdropVariant, BorderBeam, StudioBackdrop } from "../components/ui";
import { BrandOutroSceneSchema } from "../schema/videoSchema";
import { FONT_DISPLAY, FONT_UI, getTextColors, useResponsiveLayout } from "./shared";

type BrandOutroData = z.infer<typeof BrandOutroSceneSchema>;

export const BrandOutroScene: React.FC<{
  data: BrandOutroData;
  backdrop: BackdropVariant;
  accentColor: string;
  logoFile?: string;
}> = ({ data, backdrop, accentColor, logoFile = "assets/logo/cicekana-erp-logo.png" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = useResponsiveLayout();
  const colors = getTextColors(backdrop);

  const logoEnter = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 16, stiffness: 120 },
  });

  const ctaEnter = spring({
    frame: Math.max(0, frame - 16),
    fps,
    config: { damping: 16, stiffness: 130 },
  });

  return (
    <AbsoluteFill>
      <StudioBackdrop variant={backdrop} accentColor={accentColor} />
      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          gap: 28,
        }}
      >
        <div
          style={{
            padding: "18px 34px",
            borderRadius: 24,
            backgroundColor: "#FFFFFF",
            border: backdrop === "light" ? "1px solid #E3E8F0" : "none",
            boxShadow:
              backdrop === "light"
                ? "0 20px 50px rgba(7, 37, 74, 0.14)"
                : "0 24px 60px rgba(0, 0, 0, 0.35)",
            opacity: interpolate(logoEnter, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
            transform: `scale(${interpolate(logoEnter, [0, 1], [0.85, 1])})`,
          }}
        >
          <Img
            src={staticFile(logoFile)}
            style={{
              height: layout.isPortrait ? 76 : 88,
              width: "auto",
              objectFit: "contain",
              display: "block",
            }}
          />
        </div>

        <h2
          style={{
            margin: 0,
            fontFamily: FONT_DISPLAY,
            fontSize: layout.h1Size,
            fontWeight: 800,
            color: colors.primary,
            maxWidth: 1100,
            lineHeight: 1.1,
            opacity: interpolate(logoEnter, [0, 0.5], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          {data.headline}
        </h2>

        <p
          style={{
            margin: 0,
            fontFamily: FONT_UI,
            fontSize: layout.bodySize,
            color: colors.secondary,
            maxWidth: 860,
            opacity: interpolate(ctaEnter, [0, 0.5], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          {data.subheadline}
        </p>

        <div
          style={{
            position: "relative",
            padding: "20px 42px",
            borderRadius: 999,
            backgroundColor: accentColor,
            color: "#FFFFFF",
            fontFamily: FONT_DISPLAY,
            fontSize: 24,
            fontWeight: 700,
            display: "inline-flex",
            alignItems: "center",
            gap: 14,
            boxShadow: `0 18px 42px ${accentColor}55`,
            opacity: interpolate(ctaEnter, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(ctaEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <BorderBeam borderRadius={999} borderWidth={2} colorFrom="#FFFFFF" colorTo={accentColor} />
          <span>{data.ctaText}</span>
          <ArrowRight size={24} />
        </div>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "center",
            gap: 20,
            marginTop: 8,
            fontFamily: FONT_UI,
            fontSize: 19,
            color: colors.secondary,
            opacity: interpolate(ctaEnter, [0, 0.6], [0, 1], { extrapolateRight: "clamp" }),
          }}
        >
          <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
            <Globe size={19} color={accentColor} />
            {data.websiteUrl}
          </span>
          {data.contactInfo && <span>• {data.contactInfo}</span>}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
