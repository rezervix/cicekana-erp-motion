import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND } from "./theme";

interface KineticTextProps {
  text: string;
  startFrame?: number;
  highlightWords?: string[];
  accentColor?: string;
  fontSize?: number;
  lineHeight?: number;
  align?: "left" | "center" | "right";
  staggerFrames?: number;
}

export const KineticTitle: React.FC<KineticTextProps> = ({
  text,
  startFrame = 0,
  highlightWords = [],
  accentColor = BRAND.electricBlue,
  fontSize = 72,
  lineHeight = 1.15,
  align = "left",
  staggerFrames = 4,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lines = text.split("\n");
  let wordCounter = 0;

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : align === "right" ? "flex-end" : "flex-start",
        fontFamily: BRAND.fontFamily,
      }}
    >
      {lines.map((line, lineIdx) => {
        const words = line.split(" ");
        return (
          <div
            key={lineIdx}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 16,
              justifyContent: align === "center" ? "center" : "flex-start",
              overflow: "hidden",
              paddingBottom: 8,
              marginBottom: -8,
            }}
          >
            {words.map((word, wordIdx) => {
              const currentWordIdx = wordCounter++;
              const wordStart = startFrame + currentWordIdx * staggerFrames;
              const cleanWord = word.replace(/[.,…!?:;]/g, "");
              const isHighlight = highlightWords.some(
                (hw) => hw.toLowerCase() === cleanWord.toLowerCase()
              );

              const spr = spring({
                frame: frame - wordStart,
                fps,
                config: { damping: 14, stiffness: 220 },
              });

              const opacity = interpolate(spr, [0, 1], [0, 1]);
              const translateY = interpolate(spr, [0, 1], [100, 0]);
              const scale = interpolate(spr, [0, 1], [0.85, 1]);

              return (
                <div
                  key={wordIdx}
                  style={{
                    overflow: "hidden",
                    display: "inline-block",
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      fontSize,
                      lineHeight,
                      fontWeight: isHighlight ? 900 : 800,
                      letterSpacing: isHighlight ? -1.5 : -1,
                      color: isHighlight ? accentColor : BRAND.textPrimary,
                      textShadow: isHighlight
                        ? `0 0 35px ${BRAND.cyanGlow}`
                        : "none",
                      transform: `translateY(${translateY}%) scale(${scale})`,
                      opacity,
                    }}
                  >
                    {word}
                  </span>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};

export const KineticBadge: React.FC<{
  text: string;
  startFrame?: number;
  color?: string;
  bg?: string;
  icon?: React.ReactNode;
}> = ({
  text,
  startFrame = 0,
  color = BRAND.electricBlue,
  bg = "rgba(19, 124, 252, 0.12)",
  icon,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const spr = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 15, stiffness: 200 },
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 10,
        padding: "10px 22px",
        borderRadius: 999,
        background: bg,
        border: `1px solid ${color}40`,
        fontFamily: BRAND.fontFamily,
        fontSize: 22,
        fontWeight: 800,
        letterSpacing: 2.5,
        color,
        transform: `scale(${0.7 + 0.3 * spr})`,
        opacity: spr,
        boxShadow: `0 8px 24px -6px ${color}30`,
      }}
    >
      {icon || <div style={{ width: 8, height: 8, borderRadius: 4, background: color }} />}
      {text.toUpperCase()}
    </div>
  );
};

export const VoiceoverCaption: React.FC<{
  text: string;
  startFrame?: number;
  highlightWords?: string[];
}> = ({ text, startFrame = 0, highlightWords = [] }) => {
  const frame = useCurrentFrame();

  const opacity = interpolate(frame, [startFrame, startFrame + 8], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(frame, [startFrame, startFrame + 10], [14, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const words = text.split(" ");

  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        bottom: 120,
        display: "flex",
        justifyContent: "center",
        textAlign: "center",
        pointerEvents: "none",
        opacity,
        transform: `translateY(${translateY}px)`,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "8px 12px",
          padding: "16px 28px",
          borderRadius: 20,
          background: "rgba(0, 18, 57, 0.88)",
          backdropFilter: "blur(12px)",
          border: `1px solid rgba(255, 255, 255, 0.15)`,
          boxShadow: "0 20px 40px -10px rgba(0, 18, 57, 0.5)",
          fontFamily: BRAND.fontFamily,
          fontSize: 30,
          fontWeight: 600,
          color: "#FFFFFF",
          lineHeight: 1.35,
          maxWidth: 900,
        }}
      >
        {words.map((w, i) => {
          const clean = w.replace(/[.,…!?:;]/g, "");
          const isHl = highlightWords.some(
            (hw) => hw.toLowerCase() === clean.toLowerCase()
          );
          return (
            <span
              key={i}
              style={{
                color: isHl ? BRAND.vibrantCyan : "#FFFFFF",
                fontWeight: isHl ? 800 : 600,
              }}
            >
              {w}
            </span>
          );
        })}
      </div>
    </div>
  );
};

