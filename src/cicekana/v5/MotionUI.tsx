import React from "react";
import {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_V5, DISCLAIMER_V5, FONT_DISPLAY, FONT_UI, OFFICIAL_LOGO_V5, VIDEO_V5 } from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Clean corporate dark backdrop matching Çiçekana ERP's dark obsidian UI
 * blended subtly with the official logo's navy/azure depth.
 */
export const DarkStudioBackdropV5: React.FC<{
  accent?: string;
}> = ({ accent = BRAND_V5.emerald }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 75) * 38;
  const driftY = Math.cos(frame / 90) * 28;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 95% 60% at 50% 25%, #0A1B2E 0%, #070E14 48%, ${BRAND_V5.canvas} 100%)`,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle precision grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.028) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.028) 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(circle at 50% 45%, black 30%, transparent 86%)",
        }}
      />

      {/* Ambient top glow tied to active module accent */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 760,
          left: 90 + driftX,
          top: -180 + driftY,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}1F 0%, transparent 68%)`,
          filter: "blur(70px)",
        }}
      />

      {/* Ambient bottom navy glow */}
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 680,
          left: 130 - driftX,
          bottom: -140 - driftY,
          borderRadius: "50%",
          background: `radial-gradient(circle, rgba(23, 125, 249, 0.14) 0%, transparent 70%)`,
          filter: "blur(70px)",
        }}
      />
    </div>
  );
};

export const SceneHeaderV5: React.FC<{
  badge: string;
  headline: string;
  sub?: string;
  accent?: string;
}> = ({ badge, headline, sub, accent = BRAND_V5.emerald }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeP = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 200, mass: 0.7 },
  });

  const headP = spring({
    frame: frame - 3,
    fps,
    config: { damping: 22, stiffness: 170, mass: 0.8 },
  });

  const subP = spring({
    frame: frame - 10,
    fps,
    config: { damping: 24, stiffness: 165 },
  });

  const lines = headline.split("\n");

  return (
    <div
      style={{
        position: "absolute",
        top: VIDEO_V5.safeTop,
        left: VIDEO_V5.safeSide,
        right: VIDEO_V5.safeSide,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        zIndex: 20,
        pointerEvents: "none",
      }}
    >
      {/* Crisp Eyebrow Pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: 10,
          padding: "8px 18px",
          borderRadius: 999,
          background: "rgba(255, 255, 255, 0.06)",
          border: `1px solid ${accent}55`,
          opacity: interpolate(badgeP, [0, 0.35], [0, 1], CLAMP),
          transform: `translateY(${interpolate(badgeP, [0, 1], [14, 0], CLAMP)}px)`,
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: accent,
            boxShadow: `0 0 10px ${accent}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_UI,
            fontSize: 19,
            fontWeight: 700,
            letterSpacing: 1.4,
            color: BRAND_V5.textSecondary,
          }}
        >
          {badge}
        </span>
      </div>

      {/* Crisp Editorial Display Headline */}
      <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {lines.map((line, i) => (
          <div
            key={i}
            style={{
              fontFamily: FONT_DISPLAY,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.12,
              letterSpacing: -1.1,
              color: i === lines.length - 1 ? BRAND_V5.textPrimary : BRAND_V5.textPrimary,
              opacity: interpolate(headP, [0, 0.35], [0, 1], CLAMP),
              transform: `translateY(${interpolate(headP, [0, 1], [24 + i * 8, 0], CLAMP)}px)`,
            }}
          >
            {line}
          </div>
        ))}
      </div>

      {sub && (
        <div
          style={{
            fontFamily: FONT_UI,
            fontSize: 24,
            fontWeight: 500,
            lineHeight: 1.35,
            color: BRAND_V5.textMuted,
            opacity: interpolate(subP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(subP, [0, 1], [14, 0], CLAMP)}px)`,
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

export const BottomCalloutStrip: React.FC<{
  children: React.ReactNode;
  startFrame?: number;
  accent?: string;
  top?: number;
}> = ({ children, startFrame = 16, accent = BRAND_V5.emerald, top = 1265 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 22, stiffness: 170, mass: 0.8 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: VIDEO_V5.safeSide,
        right: VIDEO_V5.safeSide,
        borderRadius: 20,
        padding: "20px 24px",
        background: "rgba(12, 20, 18, 0.88)",
        border: `1px solid ${accent}40`,
        boxShadow: "0 20px 50px rgba(0, 0, 0, 0.45)",
        opacity: interpolate(p, [0, 0.35], [0, 1], CLAMP),
        transform: `translateY(${interpolate(p, [0, 1], [20, 0], CLAMP)}px)`,
        zIndex: 25,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Official Çiçekana ERP PNG logo rendered at exact aspect ratio on matching #FEFEFE plate.
 */
export const OfficialLogoPlateV5: React.FC<{
  width?: number;
  plateWidth?: number;
  plateHeight?: number;
}> = ({ width = 580, plateWidth = 740, plateHeight = 290 }) => {
  const frame = useCurrentFrame();
  const logoScale = width / OFFICIAL_LOGO_V5.crop.w;
  const logoH = Math.round(OFFICIAL_LOGO_V5.crop.h * logoScale);
  const sheen = interpolate(frame, [18, 72], [-140, 140], CLAMP);

  return (
    <div
      style={{
        position: "relative",
        width: plateWidth,
        height: plateHeight,
        borderRadius: 34,
        background: BRAND_V5.studioWhite,
        boxShadow: `
          0 32px 84px rgba(0, 0, 0, 0.72),
          0 0 0 2px rgba(203, 228, 255, 0.45),
          0 0 46px rgba(23, 125, 249, 0.28)
        `,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(112deg, transparent ${sheen - 22}%, rgba(255,255,255,0.6) ${sheen}%, transparent ${sheen + 22}%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          width,
          height: logoH,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(OFFICIAL_LOGO_V5.src)}
          style={{
            position: "absolute",
            left: -OFFICIAL_LOGO_V5.crop.x * logoScale,
            top: -OFFICIAL_LOGO_V5.crop.y * logoScale,
            width: OFFICIAL_LOGO_V5.width * logoScale,
            height: OFFICIAL_LOGO_V5.height * logoScale,
            display: "block",
          }}
        />
      </div>
    </div>
  );
};

export const BottomDisclaimerV5: React.FC = () => (
  <div
    style={{
      position: "absolute",
      bottom: 52,
      left: 56,
      right: 56,
      textAlign: "center",
      fontFamily: FONT_UI,
      fontSize: 18,
      fontWeight: 500,
      color: "rgba(248, 250, 252, 0.44)",
      zIndex: 40,
      pointerEvents: "none",
    }}
  >
    {DISCLAIMER_V5}
  </div>
);

export type SmoothPushProps = {
  direction: "left" | "right" | "up";
};

const SmoothPushComponent: React.FC<
  TransitionPresentationComponentProps<SmoothPushProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const ease = Easing.inOut(Easing.cubic)(presentationProgress);
  const { direction } = passedProps;

  if (presentationDirection === "exiting") {
    const exitShift = direction === "left" ? 28 : -28;
    const tx = direction === "up" ? 0 : exitShift * ease;
    const ty = direction === "up" ? -28 * ease : 0;
    const op = interpolate(ease, [0, 0.85, 1], [1, 0.35, 0], CLAMP);

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${tx}%, ${ty}%, 0) scale(${1 - ease * 0.04})`,
          opacity: op,
        }}
      >
        {children}
      </div>
    );
  }

  const enterStart = direction === "left" ? -100 : 100;
  const tx = direction === "up" ? 0 : enterStart * (1 - ease);
  const ty = direction === "up" ? 100 * (1 - ease) : 0;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${tx}%, ${ty}%, 0)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export function smoothPush(
  props: SmoothPushProps
): TransitionPresentation<SmoothPushProps> {
  return {
    component: SmoothPushComponent,
    props,
  };
}

