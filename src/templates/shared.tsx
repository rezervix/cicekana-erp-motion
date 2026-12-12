import React from "react";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";
import { loadFont as loadJakarta } from "@remotion/google-fonts/PlusJakartaSans";
import * as LucideIcons from "lucide-react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BackdropVariant } from "../components/ui";

export const FONT_DISPLAY = loadJakarta("normal", {
  weights: ["600", "700", "800"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

export const FONT_UI = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext"],
}).fontFamily;

export function useResponsiveLayout() {
  const { width, height } = useVideoConfig();
  const isPortrait = height > width;
  const isSquare = width === height;
  const isLandscape = width > height;

  return {
    width,
    height,
    isPortrait,
    isSquare,
    isLandscape,
    padX: isPortrait ? 64 : isSquare ? 72 : 96,
    padY: isPortrait ? 96 : isSquare ? 64 : 64,
    h1Size: isPortrait ? 56 : isSquare ? 52 : 64,
    h2Size: isPortrait ? 44 : isSquare ? 42 : 48,
    bodySize: isPortrait ? 24 : isSquare ? 22 : 24,
  };
}

export function getTextColors(backdrop: BackdropVariant) {
  const isLight = backdrop === "light";
  return {
    isLight,
    primary: isLight ? "#18293D" : "#FFFFFF",
    secondary: isLight ? "#475569" : "rgba(255, 255, 255, 0.78)",
    cardBg: isLight ? "rgba(24, 41, 61, 0.04)" : "rgba(255, 255, 255, 0.06)",
    cardBorder: isLight ? "rgba(24, 41, 61, 0.14)" : "rgba(255, 255, 255, 0.14)",
  };
}

export const SceneBadge: React.FC<{
  text: string;
  accentColor: string;
  backdrop: BackdropVariant;
  delayFrames?: number;
}> = ({ text, accentColor, backdrop, delayFrames = 0 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 18, stiffness: 140 },
  });

  const opacity = interpolate(enter, [0, 0.5], [0, 1], { extrapolateRight: "clamp" });
  const translateY = interpolate(enter, [0, 1], [16, 0]);
  const isLight = backdrop === "light";

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "8px 18px",
        borderRadius: 999,
        backgroundColor: isLight ? "rgba(24, 41, 61, 0.08)" : "rgba(255, 255, 255, 0.08)",
        border: `1px solid ${accentColor}66`,
        color: isLight ? "#18293D" : "#FFFFFF",
        fontFamily: FONT_UI,
        fontSize: 15,
        fontWeight: 700,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        opacity,
        transform: `translateY(${translateY}px)`,
        alignSelf: "flex-start",
      }}
    >
      <span
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: accentColor,
        }}
      />
      {text}
    </div>
  );
};

export const DynamicLucideIcon: React.FC<{
  name: string;
  size?: number;
  color?: string;
}> = ({ name, size = 28, color = "#06B6D4" }) => {
  const icons = LucideIcons as unknown as Record<
    string,
    React.ComponentType<{ size?: number; color?: string; strokeWidth?: number }>
  >;
  const IconComp = icons[name] ?? LucideIcons.Sparkles;
  return <IconComp size={size} color={color} strokeWidth={2} />;
};
