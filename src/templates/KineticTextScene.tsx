import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { BackdropVariant, StudioBackdrop } from "../components/ui";
import { KineticTextSceneSchema } from "../schema/videoSchema";
import { FONT_DISPLAY, FONT_UI, getTextColors, useResponsiveLayout } from "./shared";

type KineticTextData = z.infer<typeof KineticTextSceneSchema>;

export const KineticTextScene: React.FC<{
  data: KineticTextData;
  backdrop: BackdropVariant;
  accentColor: string;
}> = ({ data, backdrop, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = useResponsiveLayout();
  const colors = getTextColors(backdrop);

  const subEnter = spring({
    frame: Math.max(0, frame - (10 + data.words.length * 6)),
    fps,
    config: { damping: 20, stiffness: 110 },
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
          gap: 32,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: "18px 26px",
            maxWidth: layout.isPortrait ? 900 : 1400,
          }}
        >
          {data.words.map((word, idx) => {
            const wordEnter = spring({
              frame: Math.max(0, frame - idx * 6),
              fps,
              config: { damping: 14, stiffness: 150, mass: 0.7 },
            });
            const isAccent = data.accentWords.includes(word);
            return (
              <span
                key={idx}
                style={{
                  fontFamily: FONT_DISPLAY,
                  fontSize: layout.isPortrait ? 72 : layout.isSquare ? 74 : 92,
                  fontWeight: 800,
                  lineHeight: 1.05,
                  color: isAccent ? accentColor : colors.primary,
                  display: "inline-block",
                  opacity: interpolate(wordEnter, [0, 0.35], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                  transform: `translateY(${interpolate(wordEnter, [0, 1], [48, 0])}px) scale(${interpolate(wordEnter, [0, 1], [0.85, 1])})`,
                }}
              >
                {word}
              </span>
            );
          })}
        </div>

        {data.subtitle && (
          <p
            style={{
              margin: 0,
              fontFamily: FONT_UI,
              fontSize: layout.isPortrait ? 28 : 28,
              fontWeight: 500,
              color: colors.secondary,
              maxWidth: 960,
              opacity: interpolate(subEnter, [0, 0.4], [0, 1], {
                extrapolateRight: "clamp",
              }),
              transform: `translateY(${interpolate(subEnter, [0, 1], [20, 0])}px)`,
            }}
          >
            {data.subtitle}
          </p>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
