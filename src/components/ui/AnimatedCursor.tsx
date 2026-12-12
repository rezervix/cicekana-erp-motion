import React from "react";
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface Point {
  x: number;
  y: number;
}

export interface AnimatedCursorProps {
  from: Point;
  to: Point;
  controlPoint?: Point;
  startFrame?: number;
  arriveFrame?: number;
  clickFrame?: number;
  cursorColor?: string;
  rippleColor?: string;
  label?: string;
}

function cubicOrQuadBezier(t: number, p0: Point, p1: Point, p2: Point): Point {
  const u = 1 - t;
  return {
    x: u * u * p0.x + 2 * u * t * p1.x + t * t * p2.x,
    y: u * u * p0.y + 2 * u * t * p1.y + t * t * p2.y,
  };
}

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  from,
  to,
  controlPoint,
  startFrame = 10,
  arriveFrame = 42,
  clickFrame = 48,
  cursorColor = "#FFFFFF",
  rippleColor = "#06B6D4",
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cp = controlPoint ?? {
    x: (from.x + to.x) * 0.5 + 80,
    y: Math.min(from.y, to.y) - 90,
  };

  const moveProgress = interpolate(frame, [startFrame, arriveFrame], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  const pos = cubicOrQuadBezier(moveProgress, from, cp, to);

  // Tıklama anı ölçek sıçraması
  const clickDown = spring({
    frame: Math.max(0, frame - clickFrame),
    fps,
    config: { damping: 12, stiffness: 260, mass: 0.6 },
  });
  const clickRelease = spring({
    frame: Math.max(0, frame - (clickFrame + 6)),
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.6 },
  });

  const cursorScale =
    frame < clickFrame
      ? 1
      : 1 - 0.22 * (1 - clickRelease) * clickDown;

  // Ripple efekti
  const rippleProgress = interpolate(
    frame,
    [clickFrame, clickFrame + 24],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    }
  );
  const rippleScale = interpolate(rippleProgress, [0, 1], [0.2, 2.6]);
  const rippleOpacity =
    frame >= clickFrame
      ? interpolate(rippleProgress, [0, 0.2, 1], [0, 0.85, 0])
      : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: pos.x,
        top: pos.y,
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      {/* Tıklama Ripple Dalgası */}
      {rippleOpacity > 0 && (
        <div
          style={{
            position: "absolute",
            left: -24,
            top: -24,
            width: 48,
            height: 48,
            borderRadius: "50%",
            border: `3px solid ${rippleColor}`,
            backgroundColor: `${rippleColor}22`,
            transform: `scale(${rippleScale})`,
            opacity: rippleOpacity,
          }}
        />
      )}

      {/* İmleç SVG */}
      <div
        style={{
          transform: `scale(${cursorScale})`,
          transformOrigin: "0 0",
          filter: "drop-shadow(0 8px 16px rgba(0, 0, 0, 0.45))",
        }}
      >
        <svg width="34" height="34" viewBox="0 0 28 28" fill="none">
          <path
            d="M4 3L23 13.5L14.5 16L11.5 24.5L4 3Z"
            fill={cursorColor}
            stroke="#18293D"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </svg>

        {label && (
          <div
            style={{
              marginLeft: 22,
              marginTop: -6,
              padding: "5px 12px",
              borderRadius: 999,
              backgroundColor: "#18293D",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              color: "#FFFFFF",
              fontSize: 13,
              fontWeight: 600,
              fontFamily: "Inter, sans-serif",
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </div>
        )}
      </div>
    </div>
  );
};
