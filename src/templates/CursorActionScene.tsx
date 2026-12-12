import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { AnimatedCursor, BackdropVariant, BrowserMockup, StudioBackdrop } from "../components/ui";
import { CursorActionSceneSchema } from "../schema/videoSchema";
import { FONT_DISPLAY, FONT_UI, getTextColors, SceneBadge, useResponsiveLayout } from "./shared";

type CursorActionData = z.infer<typeof CursorActionSceneSchema>;

export const CursorActionScene: React.FC<{
  data: CursorActionData;
  backdrop: BackdropVariant;
  accentColor: string;
}> = ({ data, backdrop, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = useResponsiveLayout();
  const colors = getTextColors(backdrop);

  const clickFrame = 52;
  const resultEnter = spring({
    frame: Math.max(0, frame - (clickFrame + 8)),
    fps,
    config: { damping: 16, stiffness: 140 },
  });

  const browserW = layout.isPortrait ? 940 : layout.isSquare ? 900 : 1240;
  const browserH = layout.isPortrait ? 640 : layout.isSquare ? 560 : 680;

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
          gap: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 14,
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
        </div>

        <div style={{ position: "relative" }}>
          <BrowserMockup
            src={data.screenshot}
            url={data.url}
            width={browserW}
            height={browserH}
            tiltX={2}
            tiltY={0}
            delayFrames={4}
          />

          <AnimatedCursor
            from={data.cursorFrom}
            to={data.cursorTo}
            startFrame={14}
            arriveFrame={44}
            clickFrame={clickFrame}
            rippleColor={accentColor}
            label={data.cursorLabel}
          />

          {data.actionResultText && (
            <div
              style={{
                position: "absolute",
                bottom: 28,
                right: 28,
                padding: "14px 22px",
                borderRadius: 14,
                backgroundColor: "#18293D",
                border: `1px solid ${accentColor}`,
                color: "#FFFFFF",
                fontFamily: FONT_UI,
                fontSize: 17,
                fontWeight: 600,
                boxShadow: "0 18px 40px rgba(0, 0, 0, 0.45)",
                opacity: interpolate(resultEnter, [0, 0.4], [0, 1], {
                  extrapolateRight: "clamp",
                }),
                transform: `translateY(${interpolate(resultEnter, [0, 1], [16, 0])}px)`,
                zIndex: 40,
              }}
            >
              {data.actionResultText}
            </div>
          )}
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
