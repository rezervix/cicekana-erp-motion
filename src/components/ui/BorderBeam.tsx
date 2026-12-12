import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";

export interface BorderBeamProps {
  borderWidth?: number;
  borderRadius?: number;
  durationSec?: number;
  colorFrom?: string;
  colorTo?: string;
  delayFrames?: number;
}

export const BorderBeam: React.FC<BorderBeamProps> = ({
  borderWidth = 2,
  borderRadius = 20,
  durationSec = 4,
  colorFrom = "#06B6D4",
  colorTo = "#FFFFFF",
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const effectiveFrame = Math.max(0, frame - delayFrames);
  const cycleFrames = Math.max(1, durationSec * fps);
  const angle = ((effectiveFrame % cycleFrames) / cycleFrames) * 360;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        borderRadius,
        padding: borderWidth,
        background: `conic-gradient(from ${angle}deg at 50% 50%, transparent 0deg, transparent 250deg, ${colorFrom} 305deg, ${colorTo} 338deg, transparent 360deg)`,
        WebkitMask:
          "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
        pointerEvents: "none",
        zIndex: 10,
      }}
    />
  );
};
