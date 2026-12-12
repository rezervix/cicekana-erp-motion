import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

export type BackdropVariant = "navy" | "dark" | "light";

export interface StudioBackdropProps {
  variant?: BackdropVariant;
  accentColor?: string;
  grainOpacity?: number;
  showGrid?: boolean;
}

const PALETTES: Record<
  BackdropVariant,
  {
    bg: string;
    glowPrimary: string;
    glowSecondary: string;
    gridColor: string;
  }
> = {
  navy: {
    bg: "#18293D",
    glowPrimary: "rgba(6, 182, 212, 0.22)",
    glowSecondary: "rgba(59, 130, 246, 0.16)",
    gridColor: "rgba(255, 255, 255, 0.04)",
  },
  dark: {
    bg: "#000000",
    glowPrimary: "rgba(24, 41, 61, 0.75)",
    glowSecondary: "rgba(6, 182, 212, 0.18)",
    gridColor: "rgba(255, 255, 255, 0.045)",
  },
  light: {
    bg: "#FFFFFF",
    glowPrimary: "rgba(18, 103, 230, 0.11)",
    glowSecondary: "rgba(42, 147, 243, 0.09)",
    gridColor: "rgba(7, 37, 74, 0.035)",
  },
};

export const StudioBackdrop: React.FC<StudioBackdropProps> = ({
  variant = "navy",
  accentColor,
  grainOpacity = 0.04,
  showGrid = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const palette = PALETTES[variant];

  // Nefes alan stüdyo ışığı (CSS keyframe olmadan sinüs dalgası)
  const breath = Math.sin((frame / (fps * 3.5)) * Math.PI * 2);
  const primaryScale = interpolate(breath, [-1, 1], [0.92, 1.12]);
  const primaryOpacity = interpolate(breath, [-1, 1], [0.75, 1]);
  const secondaryOffset = interpolate(breath, [-1, 1], [-24, 24]);

  const glow1 = accentColor ? `${accentColor}33` : palette.glowPrimary;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: palette.bg,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Ana nefes alan stüdyo ışığı */}
      <div
        style={{
          position: "absolute",
          top: "-20%",
          left: "15%",
          width: "70%",
          height: "70%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${glow1} 0%, transparent 70%)`,
          transform: `scale(${primaryScale})`,
          opacity: primaryOpacity,
        }}
      />

      {/* İkincil derinlik ışığı */}
      <div
        style={{
          position: "absolute",
          bottom: "-25%",
          right: "-10%",
          width: "65%",
          height: "65%",
          borderRadius: "50%",
          background: `radial-gradient(circle, ${palette.glowSecondary} 0%, transparent 70%)`,
          transform: `translate3d(${secondaryOffset}px, ${-secondaryOffset * 0.5}px, 0)`,
        }}
      />

      {/* İnce kurumsal ızgara */}
      {showGrid && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(to right, ${palette.gridColor} 1px, transparent 1px),
              linear-gradient(to bottom, ${palette.gridColor} 1px, transparent 1px)
            `,
            backgroundSize: "64px 64px",
          }}
        />
      )}

      {/* İnce Stüdyo Doku Katmanı (sıfır SVG filtre maliyeti, beyaz temada %2.2) */}
      {grainOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: variant === "light" ? Math.min(grainOpacity, 0.022) : grainOpacity,
            backgroundImage:
              "radial-gradient(rgba(7, 37, 74, 0.35) 0.6px, transparent 0.6px), radial-gradient(rgba(18, 103, 230, 0.25) 0.6px, transparent 0.6px)",
            backgroundSize: "14px 14px",
            backgroundPosition: "0 0, 7px 7px",
          }}
        />
      )}
    </div>
  );
};
