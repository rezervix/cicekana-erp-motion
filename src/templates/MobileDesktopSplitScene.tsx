import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { z } from "zod";
import { BackdropVariant, BrowserMockup, PhoneMockup, StudioBackdrop } from "../components/ui";
import { MobileDesktopSplitSceneSchema } from "../schema/videoSchema";
import { FONT_DISPLAY, FONT_UI, getTextColors, SceneBadge, useResponsiveLayout } from "./shared";

type MobileDesktopData = z.infer<typeof MobileDesktopSplitSceneSchema>;

export const MobileDesktopSplitScene: React.FC<{
  data: MobileDesktopData;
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

  const browserW = layout.isPortrait ? 860 : layout.isSquare ? 780 : 1020;
  const browserH = layout.isPortrait ? 520 : layout.isSquare ? 460 : 600;
  const phoneW = layout.isPortrait ? 300 : layout.isSquare ? 260 : 310;
  const phoneH = layout.isPortrait ? 620 : layout.isSquare ? 540 : 640;

  return (
    <AbsoluteFill>
      <StudioBackdrop variant={backdrop} accentColor={accentColor} />
      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: 28,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 14,
            maxWidth: 1080,
            opacity: interpolate(headerEnter, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(headerEnter, [0, 1], [22, 0])}px)`,
          }}
        >
          <SceneBadge text={data.badge} accentColor={accentColor} backdrop={backdrop} />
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
          <p
            style={{
              margin: 0,
              fontFamily: FONT_UI,
              fontSize: layout.bodySize,
              color: colors.secondary,
            }}
          >
            {data.subtitle}
          </p>
        </div>

        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          <div style={{ marginRight: layout.isPortrait ? 0 : 110 }}>
            <BrowserMockup
              src={data.desktopScreenshot}
              url={data.url}
              width={browserW}
              height={browserH}
              tiltY={-6}
              tiltX={3}
              delayFrames={8}
            />
          </div>

          <div
            style={{
              position: "absolute",
              right: layout.isPortrait ? 40 : layout.isSquare ? 20 : 90,
              bottom: layout.isPortrait ? -10 : 10,
              zIndex: 20,
            }}
          >
            <PhoneMockup
              src={data.mobileScreenshot}
              width={phoneW}
              height={phoneH}
              tiltY={10}
              tiltX={4}
              delayFrames={16}
            />
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
