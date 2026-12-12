import React from "react";
import {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
import { Easing, interpolate } from "remotion";

export type CinematicSlideProps = {
  direction: "right" | "left" | "up";
  blurPx?: number;
};

/**
 * Custom directional push transition with soft depth-scale and subtle optical
 * motion blur — works in all headless Chromium builds without experimental flags.
 */
export const CinematicSlideComponent: React.FC<
  TransitionPresentationComponentProps<CinematicSlideProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const ease = Easing.inOut(Easing.cubic)(presentationProgress);
  const { direction, blurPx = 10 } = passedProps;

  if (presentationDirection === "exiting") {
    const exitOffset = direction === "right" ? -38 : direction === "left" ? 38 : -32;
    const tx = direction === "up" ? 0 : exitOffset * ease;
    const ty = direction === "up" ? exitOffset * ease : 0;
    const scale = 1 - ease * 0.08;
    const opacity = interpolate(ease, [0, 0.85, 1], [1, 0.35, 0], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    });
    const blur = Math.sin(ease * Math.PI) * blurPx * 0.7;

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${tx}%, ${ty}%, 0) scale(${scale})`,
          opacity,
          filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
        }}
      >
        {children}
      </div>
    );
  }

  const enterStart = direction === "right" ? 100 : direction === "left" ? -100 : 100;
  const tx = direction === "up" ? 0 : enterStart * (1 - ease);
  const ty = direction === "up" ? enterStart * (1 - ease) : 0;
  const scale = 1.06 - ease * 0.06;
  const blur = Math.sin(ease * Math.PI) * blurPx;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${tx}%, ${ty}%, 0) scale(${scale})`,
          filter: blur > 0.3 ? `blur(${blur.toFixed(1)}px)` : undefined,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export function cinematicSlide(
  props: CinematicSlideProps
): TransitionPresentation<CinematicSlideProps> {
  return {
    component: CinematicSlideComponent,
    props,
  };
}
