import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export interface NumberTickerProps {
  value: number;
  from?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  delayFrames?: number;
  style?: React.CSSProperties;
}

export const NumberTicker: React.FC<NumberTickerProps> = ({
  value,
  from = 0,
  prefix = "",
  suffix = "",
  decimals = 0,
  delayFrames = 0,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: { damping: 24, stiffness: 80, mass: 1 },
  });

  const current = interpolate(progress, [0, 1], [from, value]);
  const formatted = current.toLocaleString("tr-TR", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });

  return (
    <span
      style={{
        fontVariantNumeric: "tabular-nums",
        ...style,
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
