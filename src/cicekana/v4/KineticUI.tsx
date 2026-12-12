import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND, DISCLAIMER_V4, FONT_DISPLAY, FONT_UI, VIDEO_V4 } from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const StudioBackdrop2D: React.FC<{ variant: "dark" | "light" }> = ({ variant }) => {
  const frame = useCurrentFrame();
  const driftA = Math.sin(frame / 55) * 45;
  const driftB = Math.cos(frame / 70) * 35;

  if (variant === "dark") {
    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 90% 60% at 50% 42%, ${BRAND.navyMid} 0%, ${BRAND.navy} 48%, ${BRAND.navyDeep} 100%)`,
          overflow: "hidden",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `linear-gradient(to right, rgba(23,125,249,0.06) 1px, transparent 1px),
                              linear-gradient(to bottom, rgba(23,125,249,0.06) 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(circle at 50% 50%, black 35%, transparent 85%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 820,
            height: 820,
            left: 130 + driftA,
            top: 460 + driftB,
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(23, 125, 249, 0.24) 0%, transparent 68%)`,
            filter: "blur(60px)",
          }}
        />
      </div>
    );
  }

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `linear-gradient(180deg, ${BRAND.studioWhite} 0%, ${BRAND.slateLight} 58%, #E4ECF7 100%)`,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, rgba(7,37,74,0.035) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(7,37,74,0.035) 1px, transparent 1px)`,
          backgroundSize: "64px 64px",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 960,
          height: 960,
          right: -320 + driftA,
          top: -280 + driftB,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(38, 142, 246, 0.14) 0%, transparent 68%)",
          filter: "blur(70px)",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 820,
          left: -260 - driftB,
          bottom: 120 + driftA,
          borderRadius: "50%",
          background: "radial-gradient(circle, rgba(7, 37, 74, 0.08) 0%, transparent 68%)",
          filter: "blur(70px)",
        }}
      />
    </div>
  );
};

export const KineticEyebrow: React.FC<{
  text: string;
  startFrame?: number;
  accent?: string;
  darkSurface?: boolean;
}> = ({ text, startFrame = 0, accent = BRAND.azure, darkSurface = false }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 24, stiffness: 220, mass: 0.7 },
  });

  const wipe = interpolate(p, [0, 1], [100, 0], CLAMP);

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 12,
        padding: "11px 22px",
        borderRadius: 999,
        background: darkSurface ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.92)",
        border: `1.5px solid ${darkSurface ? "rgba(56, 189, 248, 0.35)" : "rgba(7, 37, 74, 0.12)"}`,
        boxShadow: darkSurface ? "0 10px 30px rgba(0,0,0,0.25)" : "0 10px 26px rgba(7, 37, 74, 0.08)",
        backdropFilter: "blur(14px)",
        clipPath: `inset(0 ${wipe}% 0 0 round 999px)`,
        opacity: interpolate(p, [0, 0.3], [0, 1], CLAMP),
        alignSelf: "flex-start",
      }}
    >
      <span
        style={{
          width: 10,
          height: 10,
          borderRadius: "50%",
          background: accent,
          boxShadow: `0 0 12px ${accent}`,
        }}
      />
      <span
        style={{
          fontFamily: FONT_UI,
          fontSize: 22,
          fontWeight: 700,
          letterSpacing: 1.5,
          color: darkSurface ? BRAND.studioWhite : BRAND.navy,
        }}
      >
        {text}
      </span>
    </div>
  );
};

export const KineticHeadline: React.FC<{
  text: string;
  startFrame?: number;
  highlightWords?: readonly string[];
  accentColor?: string;
  darkSurface?: boolean;
  fontSize?: number;
}> = ({
  text,
  startFrame = 4,
  highlightWords = [],
  accentColor = BRAND.azure,
  darkSurface = false,
  fontSize = 68,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = text.split("\n");
  let wordCounter = 0;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <div
            key={lineIdx}
            style={{
              display: "flex",
              flexWrap: "wrap",
              columnGap: 16,
              rowGap: 4,
              alignItems: "baseline",
            }}
          >
            {words.map((word, wIdx) => {
              const idx = wordCounter++;
              const s = spring({
                frame: frame - (startFrame + idx * 4),
                fps,
                config: { damping: 22, stiffness: 190, mass: 0.75 },
              });
              const clean = word.replace(/[.,!?…:]/g, "");
              const isHighlight = highlightWords.some((hw) => clean.includes(hw));
              const sweepProgress = spring({
                frame: frame - (startFrame + idx * 4 + 5),
                fps,
                config: { damping: 24, stiffness: 180 },
              });

              const ty = interpolate(s, [0, 1], [60, 0], CLAMP);
              const op = interpolate(s, [0, 0.35], [0, 1], CLAMP);

              return (
                <span
                  key={`${lineIdx}-${wIdx}`}
                  style={{
                    position: "relative",
                    display: "inline-block",
                    overflow: "hidden",
                    paddingBottom: 14,
                    marginBottom: -14,
                  }}
                >
                  <span
                    style={{
                      position: "relative",
                      display: "inline-block",
                      fontFamily: FONT_DISPLAY,
                      fontSize,
                      fontWeight: 800,
                      lineHeight: 1.12,
                      letterSpacing: -1.4,
                      color: isHighlight
                        ? accentColor
                        : darkSurface
                        ? BRAND.studioWhite
                        : BRAND.navy,
                      transform: `translateY(${ty}px)`,
                      opacity: op,
                    }}
                  >
                    {word}
                    {isHighlight && (
                      <span
                        style={{
                          position: "absolute",
                          left: 0,
                          right: 0,
                          bottom: -8,
                          height: 5,
                          borderRadius: 3,
                          background: accentColor,
                          transformOrigin: "left center",
                          transform: `scaleX(${sweepProgress})`,
                          opacity: 0.9,
                        }}
                      />
                    )}
                  </span>
                </span>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export const GlassCardOverlay: React.FC<{
  startFrame?: number;
  children: React.ReactNode;
  accent?: string;
  dark?: boolean;
  style?: React.CSSProperties;
}> = ({ startFrame = 20, children, accent = BRAND.azure, dark = false, style }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 20, stiffness: 170, mass: 0.8 },
  });

  const ty = interpolate(p, [0, 1], [36, 0], CLAMP);
  const scale = interpolate(p, [0, 1], [0.94, 1], CLAMP);

  return (
    <div
      style={{
        borderRadius: 26,
        padding: "22px 26px",
        background: dark ? "rgba(7, 37, 74, 0.86)" : "rgba(255, 255, 255, 0.88)",
        backdropFilter: "blur(20px)",
        border: `1.5px solid ${dark ? "rgba(56, 189, 248, 0.38)" : "rgba(7, 37, 74, 0.1)"}`,
        boxShadow: dark
          ? `0 24px 60px rgba(3, 18, 39, 0.48), 0 0 0 1px ${accent}33`
          : `0 24px 55px rgba(7, 37, 74, 0.12), inset 0 1px 0 rgba(255,255,255,0.9)`,
        transform: `translateY(${ty}px) scale(${scale})`,
        opacity: interpolate(p, [0, 0.3], [0, 1], CLAMP),
        ...style,
      }}
    >
      {children}
    </div>
  );
};

export const SceneHeaderSafe: React.FC<{
  badge: string;
  headline: string;
  highlight: readonly string[];
  accent?: string;
  darkSurface?: boolean;
  subline?: string;
}> = ({ badge, headline, highlight, accent = BRAND.azure, darkSurface = false, subline }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const subP = spring({
    frame: frame - 18,
    fps,
    config: { damping: 24, stiffness: 170 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: VIDEO_V4.safeTop,
        left: VIDEO_V4.safeSide,
        right: VIDEO_V4.safeSide,
        display: "flex",
        flexDirection: "column",
        gap: 18,
        zIndex: 20,
        pointerEvents: "none",
      }}
    >
      <KineticEyebrow text={badge} startFrame={0} accent={accent} darkSurface={darkSurface} />
      <KineticHeadline
        text={headline}
        startFrame={4}
        highlightWords={highlight}
        accentColor={accent}
        darkSurface={darkSurface}
      />
      {subline && (
        <div
          style={{
            fontFamily: FONT_UI,
            fontSize: 28,
            fontWeight: 500,
            lineHeight: 1.38,
            color: darkSurface ? "rgba(248, 250, 252, 0.84)" : BRAND.textMuted,
            opacity: subP,
            transform: `translateY(${interpolate(subP, [0, 1], [16, 0], CLAMP)}px)`,
          }}
        >
          {subline}
        </div>
      )}
    </div>
  );
};

export const BottomComplianceNote: React.FC<{ lightText?: boolean }> = ({ lightText = false }) => (
  <div
    style={{
      position: "absolute",
      bottom: 58,
      left: 72,
      right: 72,
      textAlign: "center",
      fontFamily: FONT_UI,
      fontSize: 19,
      fontWeight: 500,
      letterSpacing: 0.1,
      color: lightText ? "rgba(248, 250, 252, 0.56)" : "rgba(7, 37, 74, 0.48)",
      zIndex: 40,
      pointerEvents: "none",
    }}
  >
    {DISCLAIMER_V4}
  </div>
);
