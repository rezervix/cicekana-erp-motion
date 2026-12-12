import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { BackdropVariant, BorderBeam, NumberTicker, StudioBackdrop } from "../components/ui";
import { MetricsCounterSceneSchema } from "../schema/videoSchema";
import { FONT_DISPLAY, FONT_UI, getTextColors, SceneBadge, useResponsiveLayout } from "./shared";

type MetricsCounterData = z.infer<typeof MetricsCounterSceneSchema>;

export const MetricsCounterScene: React.FC<{
  data: MetricsCounterData;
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

  const cols = layout.isPortrait
    ? 1
    : data.metrics.length <= 2
    ? data.metrics.length
    : layout.isSquare
    ? 2
    : data.metrics.length;

  return (
    <AbsoluteFill>
      <StudioBackdrop variant={backdrop} accentColor={accentColor} />
      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 36,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 16,
            opacity: interpolate(headerEnter, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(headerEnter, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ alignSelf: "center" }}>
            <SceneBadge text={data.badge} accentColor={accentColor} backdrop={backdrop} />
          </div>
          <h2
            style={{
              margin: 0,
              fontFamily: FONT_DISPLAY,
              fontSize: layout.h2Size,
              fontWeight: 800,
              color: colors.primary,
            }}
          >
            {data.title}
          </h2>
          {data.subtitle && (
            <p
              style={{
                margin: 0,
                fontFamily: FONT_UI,
                fontSize: layout.bodySize,
                color: colors.secondary,
                maxWidth: 880,
              }}
            >
              {data.subtitle}
            </p>
          )}
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
            gap: 24,
          }}
        >
          {data.metrics.map((metric, idx) => {
            const cardEnter = spring({
              frame: Math.max(0, frame - (12 + idx * 7)),
              fps,
              config: { damping: 18, stiffness: 120 },
            });

            return (
              <div
                key={idx}
                style={{
                  position: "relative",
                  padding: "36px 28px",
                  borderRadius: 24,
                  backgroundColor: colors.cardBg,
                  border: `1px solid ${colors.cardBorder}`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                  gap: 12,
                  opacity: interpolate(cardEnter, [0, 0.4], [0, 1], {
                    extrapolateRight: "clamp",
                  }),
                  transform: `translateY(${interpolate(cardEnter, [0, 1], [30, 0])}px)`,
                }}
              >
                <BorderBeam borderRadius={24} borderWidth={2} delayFrames={idx * 10} colorFrom={accentColor} />
                <NumberTicker
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                  decimals={metric.decimals}
                  delayFrames={14 + idx * 7}
                  style={{
                    fontFamily: FONT_DISPLAY,
                    fontSize: layout.isPortrait ? 56 : 64,
                    fontWeight: 800,
                    color: accentColor,
                    lineHeight: 1.05,
                  }}
                />
                <div
                  style={{
                    fontFamily: FONT_UI,
                    fontSize: 20,
                    fontWeight: 600,
                    color: colors.primary,
                  }}
                >
                  {metric.label}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
