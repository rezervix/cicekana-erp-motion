import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BorderBeam } from "./BorderBeam";

export interface PhoneMockupProps {
  src?: string;
  width?: number;
  height?: number;
  tiltX?: number;
  tiltY?: number;
  showBeam?: boolean;
  delayFrames?: number;
  children?: React.ReactNode;
}

export const PhoneMockup: React.FC<PhoneMockupProps> = ({
  src,
  width = 340,
  height = 700,
  tiltX = 4,
  tiltY = 10,
  showBeam = true,
  delayFrames = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 17, stiffness: 120, mass: 0.85 },
  });

  const translateY = interpolate(enter, [0, 1], [70, 0]);
  const scale = interpolate(enter, [0, 1], [0.9, 1]);
  const opacity = interpolate(enter, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  const floatRotY = tiltY + Math.cos(frame / (fps * 2.4)) * 2;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        opacity,
        transform: `perspective(1600px) translateY(${translateY}px) scale(${scale}) rotateX(${tiltX}deg) rotateY(${floatRotY}deg)`,
        borderRadius: 46,
        padding: 12,
        backgroundColor: "#0B121C",
        boxShadow:
          "0 36px 80px -12px rgba(0, 0, 0, 0.65), 0 0 0 2px rgba(255, 255, 255, 0.16)",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {showBeam && <BorderBeam borderRadius={46} borderWidth={2} colorFrom="#06B6D4" />}

      {/* Ekran */}
      <div
        style={{
          position: "relative",
          flex: 1,
          borderRadius: 36,
          overflow: "hidden",
          backgroundColor: "#FFFFFF",
        }}
      >
        {/* Dynamic Island */}
        <div
          style={{
            position: "absolute",
            top: 12,
            left: "50%",
            transform: "translateX(-50%)",
            width: 96,
            height: 26,
            borderRadius: 14,
            backgroundColor: "#000000",
            zIndex: 20,
          }}
        />

        {src ? (
          <Img
            src={src.startsWith("http") ? src : staticFile(src)}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: "top center",
              display: "block",
            }}
          />
        ) : (
          children
        )}
      </div>
    </div>
  );
};
