import React from "react";
import { Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BorderBeam } from "./BorderBeam";

export interface BrowserMockupProps {
  src?: string;
  url?: string;
  title?: string;
  width?: number;
  height?: number;
  tiltX?: number;
  tiltY?: number;
  showBeam?: boolean;
  delayFrames?: number;
  children?: React.ReactNode;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  src,
  url = "cicekanaerpdemo.cicekanatechmedia.com",
  title,
  width = 1120,
  height = 660,
  tiltX = 4,
  tiltY = -8,
  showBeam = true,
  delayFrames = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 18, stiffness: 110, mass: 0.9 },
  });

  const translateY = interpolate(enter, [0, 1], [60, 0]);
  const scale = interpolate(enter, [0, 1], [0.92, 1]);
  const opacity = interpolate(enter, [0, 0.4], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Hafif 3D nefes alma hareketi
  const floatRotY = tiltY + Math.sin(frame / (fps * 2.2)) * 1.5;
  const floatRotX = tiltX + Math.cos(frame / (fps * 2.8)) * 0.8;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        opacity,
        transform: `perspective(1800px) translateY(${translateY}px) scale(${scale}) rotateX(${floatRotX}deg) rotateY(${floatRotY}deg)`,
        transformStyle: "preserve-3d",
        borderRadius: 20,
        backgroundColor: "#0F172A",
        boxShadow:
          "0 40px 90px -15px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 255, 255, 0.14)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {showBeam && <BorderBeam borderRadius={20} borderWidth={2} />}

      {/* Tarayıcı üst çubuğu */}
      <div
        style={{
          height: 46,
          backgroundColor: "#18293D",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          alignItems: "center",
          padding: "0 18px",
          gap: 14,
          flexShrink: 0,
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#EF4444" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#F59E0B" }} />
          <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#10B981" }} />
        </div>

        <div
          style={{
            flex: 1,
            height: 28,
            borderRadius: 8,
            backgroundColor: "rgba(0, 0, 0, 0.28)",
            border: "1px solid rgba(255, 255, 255, 0.08)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            color: "rgba(255, 255, 255, 0.72)",
            fontSize: 13,
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.01em",
          }}
        >
          {title ? `${title} — ${url}` : url}
        </div>
      </div>

      {/* İçerik alanı */}
      <div
        style={{
          position: "relative",
          flex: 1,
          backgroundColor: "#FFFFFF",
          overflow: "hidden",
        }}
      >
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
