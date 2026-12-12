import React from "react";
import { AlertTriangle } from "lucide-react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BackdropVariant, BorderBeam, StudioBackdrop } from "../components/ui";
import { HookProblemSceneSchema } from "../schema/videoSchema";
import { z } from "zod";
import { FONT_DISPLAY, FONT_UI, getTextColors, SceneBadge, useResponsiveLayout } from "./shared";

type HookProblemData = z.infer<typeof HookProblemSceneSchema>;

export const HookProblemScene: React.FC<{
  data: HookProblemData;
  backdrop: BackdropVariant;
  accentColor: string;
}> = ({ data, backdrop, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = useResponsiveLayout();
  const colors = getTextColors(backdrop);

  const titleEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const subEnter = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 20, stiffness: 110 },
  });

  const renderHeadline = () => {
    if (!data.highlightWord || !data.headline.includes(data.highlightWord)) {
      return data.headline;
    }
    const parts = data.headline.split(data.highlightWord);
    return (
      <>
        {parts[0]}
        <span style={{ color: accentColor }}>{data.highlightWord}</span>
        {parts.slice(1).join(data.highlightWord)}
      </>
    );
  };

  return (
    <AbsoluteFill>
      <StudioBackdrop variant={backdrop} accentColor={accentColor} />
      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: layout.isPortrait ? 32 : 28,
        }}
      >
        <SceneBadge text={data.badge} accentColor={accentColor} backdrop={backdrop} />

        <h1
          style={{
            margin: 0,
            fontFamily: FONT_DISPLAY,
            fontSize: layout.h1Size,
            fontWeight: 800,
            lineHeight: 1.1,
            color: colors.primary,
            maxWidth: layout.isLandscape ? 1200 : "100%",
            opacity: interpolate(titleEnter, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(titleEnter, [0, 1], [32, 0])}px)`,
          }}
        >
          {renderHeadline()}
        </h1>

        <p
          style={{
            margin: 0,
            fontFamily: FONT_UI,
            fontSize: layout.bodySize,
            lineHeight: 1.45,
            color: colors.secondary,
            maxWidth: 960,
            opacity: interpolate(subEnter, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(subEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          {data.subheadline}
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: layout.isPortrait
              ? "1fr"
              : data.painPoints.length >= 2
              ? "repeat(2, minmax(0, 1fr))"
              : "1fr",
            gap: 20,
            marginTop: 8,
            maxWidth: 1280,
          }}
        >
          {data.painPoints.map((point, idx) => {
            const cardEnter = spring({
              frame: Math.max(0, frame - (20 + idx * 7)),
              fps,
              config: { damping: 18, stiffness: 120 },
            });
            return (
              <div
                key={idx}
                style={{
                  position: "relative",
                  padding: "22px 26px",
                  borderRadius: 18,
                  backgroundColor: colors.cardBg,
                  border: `1px solid ${colors.cardBorder}`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  opacity: interpolate(cardEnter, [0, 0.4], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                  transform: `translateY(${interpolate(cardEnter, [0, 1], [28, 0])}px)`,
                }}
              >
                <BorderBeam borderRadius={18} borderWidth={1.5} delayFrames={idx * 12} colorFrom={accentColor} />
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 12,
                    backgroundColor: `${accentColor}22`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0,
                  }}
                >
                  <AlertTriangle size={22} color={accentColor} />
                </div>
                <span
                  style={{
                    fontFamily: FONT_UI,
                    fontSize: layout.isPortrait ? 22 : 20,
                    fontWeight: 600,
                    color: colors.primary,
                    lineHeight: 1.35,
                  }}
                >
                  {point}
                </span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
