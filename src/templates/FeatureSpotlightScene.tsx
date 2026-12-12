import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { BackdropVariant, BorderBeam, StudioBackdrop } from "../components/ui";
import { FeatureSpotlightSceneSchema } from "../schema/videoSchema";
import {
  DynamicLucideIcon,
  FONT_DISPLAY,
  FONT_UI,
  getTextColors,
  SceneBadge,
  useResponsiveLayout,
} from "./shared";

type FeatureSpotlightData = z.infer<typeof FeatureSpotlightSceneSchema>;

export const FeatureSpotlightScene: React.FC<{
  data: FeatureSpotlightData;
  backdrop: BackdropVariant;
  accentColor: string;
}> = ({ data, backdrop, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = useResponsiveLayout();
  const colors = getTextColors(backdrop);

  const headerEnter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const cols = layout.isPortrait ? 1 : data.features.length <= 2 ? 2 : 3;

  return (
    <AbsoluteFill>
      <StudioBackdrop variant={backdrop} accentColor={accentColor} />
      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 32,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 16,
            maxWidth: 1080,
            opacity: interpolate(headerEnter, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(headerEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <SceneBadge text={data.badge} accentColor={accentColor} backdrop={backdrop} />
          <h2
            style={{
              margin: 0,
              fontFamily: FONT_DISPLAY,
              fontSize: layout.h2Size,
              fontWeight: 800,
              lineHeight: 1.12,
              color: colors.primary,
            }}
          >
            {data.title}
          </h2>
          <p
            style={{
              margin: 0,
              fontFamily: FONT_UI,
              fontSize: layout.bodySize,
              lineHeight: 1.45,
              color: colors.secondary,
            }}
          >
            {data.description}
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            gap: 24,
          }}
        >
          {data.features.map((feat, idx) => {
            const cardEnter = spring({
              frame: Math.max(0, frame - (14 + idx * 6)),
              fps,
              config: { damping: 18, stiffness: 120 },
            });
            return (
              <div
                key={idx}
                style={{
                  position: "relative",
                  padding: "28px 28px",
                  borderRadius: 20,
                  backgroundColor: colors.cardBg,
                  border: `1px solid ${colors.cardBorder}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 14,
                  opacity: interpolate(cardEnter, [0, 0.4], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                  transform: `translateY(${interpolate(cardEnter, [0, 1], [32, 0])}px)`,
                }}
              >
                <BorderBeam borderRadius={20} borderWidth={1.5} delayFrames={idx * 10} colorFrom={accentColor} />
                <div
                  style={{
                    width: 52,
                    height: 52,
                    borderRadius: 14,
                    backgroundColor: `${accentColor}22`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <DynamicLucideIcon name={feat.icon} size={26} color={accentColor} />
                </div>
                <div
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: 22,
                    fontWeight: 700,
                    color: colors.primary,
                  }}
                >
                  {feat.title}
                </div>
                <div
                  style={{
                    fontFamily: FONT_UI,
                    fontSize: 17,
                    lineHeight: 1.45,
                    color: colors.secondary,
                  }}
                >
                  {feat.detail}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
