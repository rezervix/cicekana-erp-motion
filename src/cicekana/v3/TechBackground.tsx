import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BRAND, DISCLAIMER, DURATIONS } from "./theme";

export const TechBackground: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle floating ambient lights
  const drift1 = Math.sin(frame / 60) * 40;
  const drift2 = Math.cos(frame / 75) * 35;

  return (
    <AbsoluteFill
      style={{
        background: `linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 50%, #E2E8F0 100%)`,
        overflow: "hidden",
      }}
    >
      {/* Subtle Tech Grid Pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(to right, rgba(19, 124, 252, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(19, 124, 252, 0.05) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          opacity: 0.7,
        }}
      />

      {/* Floating Radial Ambient Light 1 (Cyan) */}
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          left: -300 + drift1,
          top: -200,
          background: `radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(255, 255, 255, 0) 70%)`,
          filter: "blur(60px)",
          pointerEvents: "none",
        }}
      />

      {/* Floating Radial Ambient Light 2 (Electric Blue) */}
      <div
        style={{
          position: "absolute",
          width: 1000,
          height: 1000,
          borderRadius: "50%",
          right: -350 - drift2,
          top: 700 + drift1,
          background: `radial-gradient(circle, rgba(19, 124, 252, 0.14) 0%, rgba(255, 255, 255, 0) 70%)`,
          filter: "blur(70px)",
          pointerEvents: "none",
        }}
      />
    </AbsoluteFill>
  );
};

export const StoryboardProgress: React.FC = () => {
  const frame = useCurrentFrame();

  const sceneStarts = [
    0,
    DURATIONS.scene1,
    DURATIONS.scene1 + DURATIONS.scene2,
    DURATIONS.scene1 + DURATIONS.scene2 + DURATIONS.scene3,
    DURATIONS.scene1 + DURATIONS.scene2 + DURATIONS.scene3 + DURATIONS.scene4,
  ];
  const sceneDurations = [
    DURATIONS.scene1,
    DURATIONS.scene2,
    DURATIONS.scene3,
    DURATIONS.scene4,
    DURATIONS.scene5,
  ];

  // In the final closing stage (frames 485+), hide progress bar
  if (frame > 485) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: 70,
        left: 70,
        right: 70,
        display: "flex",
        gap: 12,
        zIndex: 50,
      }}
    >
      {sceneStarts.map((start, i) => {
        const dur = sceneDurations[i];
        const fill =
          frame < start
            ? 0
            : frame >= start + dur
            ? 1
            : Math.min(1, (frame - start) / dur);

        return (
          <div
            key={i}
            style={{
              flex: 1,
              height: 6,
              borderRadius: 3,
              background: "rgba(0, 18, 57, 0.12)",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${fill * 100}%`,
                height: "100%",
                background: BRAND.electricBlue,
                boxShadow: fill > 0 ? `0 0 8px ${BRAND.electricBlue}` : "none",
              }}
            />
          </div>
        );
      })}
    </div>
  );
};

export const BottomDisclaimer: React.FC = () => {
  const frame = useCurrentFrame();
  if (frame > 480) return null;

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        bottom: 50,
        textAlign: "center",
        fontFamily: BRAND.fontFamily,
        fontSize: 20,
        color: BRAND.textMuted,
        letterSpacing: 0.2,
        zIndex: 40,
      }}
    >
      {DISCLAIMER}
    </div>
  );
};

