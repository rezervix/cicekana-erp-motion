import React from "react";
import {
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  BRAND_FINANCE,
  CropRect,
  FINANS_SCREEN,
} from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM_EASE = Easing.bezier(0.45, 0.04, 0.24, 1);

export interface CamKey {
  f: number;
  r: CropRect;
}

export interface FocusHighlight {
  r: CropRect;
  from: number;
  to?: number;
  color?: string;
  dimOutside?: boolean;
}

function interpolateCamera(frame: number, keys: readonly CamKey[]): CropRect {
  if (keys.length === 0) {
    return { x: 0, y: 0, w: FINANS_SCREEN.width, h: FINANS_SCREEN.height };
  }
  if (frame <= keys[0].f) return keys[0].r;

  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame <= b.f) {
      const span = Math.max(1, b.f - a.f);
      const t = CAM_EASE((frame - a.f) / span);
      const lerp = (p: number, q: number) => p + (q - p) * t;
      // Log-space zoom interpolation prevents perceived speed warping during push-ins
      const lw = Math.exp(lerp(Math.log(a.r.w), Math.log(b.r.w)));
      const lh = Math.exp(lerp(Math.log(a.r.h), Math.log(b.r.h)));
      const cx = lerp(a.r.x + a.r.w / 2, b.r.x + b.r.w / 2);
      const cy = lerp(a.r.y + a.r.h / 2, b.r.y + b.r.h / 2);
      return { x: cx - lw / 2, y: cy - lh / 2, w: lw, h: lh };
    }
  }
  return keys[keys.length - 1].r;
}

interface FinanceStageProps {
  clip: CropRect;
  keys: readonly CamKey[];
  highlights?: readonly FocusHighlight[];
  width?: number;
  height?: number;
  enterDelay?: number;
  accentColor?: string;
  fullBleed?: boolean;
  showSpecSheen?: boolean;
}

/**
 * Pure, frameless-style Real ERP Interface Camera Stage (zero device mockups,
 * zero synthetic browser chrome). Displays real Finans.png pixels directly with
 * log-space camera moves, optical light sweep, and pixel-locked spotlight rings.
 */
export const FinanceStage: React.FC<FinanceStageProps> = ({
  clip,
  keys,
  highlights = [],
  width = 1004,
  height = 700,
  enterDelay = 0,
  accentColor = BRAND_FINANCE.turquoise,
  fullBleed = false,
  showSpecSheen = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = spring({
    frame: frame - enterDelay,
    fps,
    config: { damping: 24, stiffness: 155, mass: 0.9 },
  });

  const rect = interpolateCamera(frame, keys);
  const scale = Math.min(width / rect.w, height / rect.h);

  const clampAxis = (
    center: number,
    visibleSpan: number,
    min: number,
    span: number
  ) =>
    visibleSpan >= span
      ? min + span / 2
      : Math.min(
          Math.max(center, min + visibleSpan / 2),
          min + span - visibleSpan / 2
        );

  const cx = clampAxis(rect.x + rect.w / 2, width / scale, clip.x, clip.w);
  const cy = clampAxis(rect.y + rect.h / 2, height / scale, clip.y, clip.h);
  const tx = width / 2 - cx * scale;
  const ty = height / 2 - cy * scale;

  const entryY = interpolate(enterP, [0, 1], [28, 0], CLAMP);
  const entryScale = interpolate(enterP, [0, 1], [0.97, 1], CLAMP);
  const entryOp = interpolate(enterP, [0, 0.35], [0, 1], CLAMP);

  // Subtle architectural specular sweep across the real UI plane
  const sheenPos = interpolate(frame, [12, 95], [-40, 140], CLAMP);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: fullBleed ? 0 : 20,
        overflow: "hidden",
        background: BRAND_FINANCE.stageSurface,
        border: fullBleed
          ? "none"
          : `1px solid rgba(255, 255, 255, 0.14)`,
        borderTop: fullBleed
          ? `1px solid ${accentColor}44`
          : `1px solid rgba(255, 255, 255, 0.14)`,
        borderBottom: fullBleed
          ? `1px solid ${accentColor}44`
          : `1px solid rgba(255, 255, 255, 0.14)`,
        boxShadow: fullBleed
          ? `0 28px 80px rgba(0, 0, 0, 0.72), 0 0 48px ${accentColor}1A`
          : `0 32px 84px rgba(0, 0, 0, 0.75), 0 0 0 1px ${accentColor}26, 0 0 42px ${accentColor}1C`,
        transform: `translateY(${entryY}px) scale(${entryScale})`,
        opacity: entryOp,
      }}
    >
      {/* Transformed Real Screenshot Plane */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: FINANS_SCREEN.width,
          height: FINANS_SCREEN.height,
          transformOrigin: "0 0",
          transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
        }}
      >
        {/* Clipped Real Screenshot Layer */}
        <div
          style={{
            position: "absolute",
            left: clip.x,
            top: clip.y,
            width: clip.w,
            height: clip.h,
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile(FINANS_SCREEN.src)}
            style={{
              position: "absolute",
              left: -clip.x,
              top: -clip.y,
              width: FINANS_SCREEN.width,
              height: FINANS_SCREEN.height,
              display: "block",
            }}
          />
        </div>

        {/* Coordinate-Locked Precision Spotlights */}
        {highlights.map((h, idx) => {
          const end = h.to ?? 99999;
          const op = interpolate(
            frame,
            [h.from, h.from + 7, end, end + 7],
            [0, 1, 1, 0],
            CLAMP
          );
          if (op <= 0.01) return null;

          const settle = interpolate(frame, [h.from, h.from + 11], [6, 0], {
            ...CLAMP,
            easing: Easing.out(Easing.cubic),
          });
          const pulse = 0.9 + 0.1 * Math.sin((frame - h.from) / 6);
          const pad = 3 + settle;
          const strokeColor = h.color ?? accentColor;

          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: h.r.x - pad,
                top: h.r.y - pad,
                width: h.r.w + pad * 2,
                height: h.r.h + pad * 2,
                borderRadius: 10 / scale + 4,
                border: `${2.8 / scale}px solid ${strokeColor}`,
                boxShadow: h.dimOutside
                  ? `0 0 0 9999px rgba(4, 11, 20, ${0.5 * op}), 0 0 ${16 / scale}px ${strokeColor}88`
                  : `0 0 ${14 / scale}px ${strokeColor}80, inset 0 0 ${10 / scale}px ${strokeColor}22`,
                opacity: op * pulse,
                pointerEvents: "none",
              }}
            />
          );
        })}
      </div>

      {/* Ultra-restrained optical light sweep */}
      {showSpecSheen && sheenPos > -35 && sheenPos < 135 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(110deg, transparent ${sheenPos - 18}%, rgba(255, 255, 255, 0.045) ${sheenPos}%, transparent ${sheenPos + 18}%)`,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

interface RealScreenSliceProps {
  rect: CropRect;
  width: number;
  height?: number;
  accentColor?: string;
  enterFrame?: number;
  label?: string;
}

/**
 * High-clarity layered detail card displaying an exact cropped region of Finans.png
 * with zero distortion or synthetic re-rendering.
 */
export const RealScreenSlice: React.FC<RealScreenSliceProps> = ({
  rect,
  width,
  height,
  accentColor = BRAND_FINANCE.turquoise,
  enterFrame = 0,
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - enterFrame,
    fps,
    config: { damping: 22, stiffness: 170, mass: 0.8 },
  });

  const computedH = height ?? Math.round((rect.h / rect.w) * width);
  const scale = Math.min(width / rect.w, computedH / rect.h);
  const renderW = rect.w * scale;
  const renderH = rect.h * scale;
  const offX = (width - renderW) / 2;
  const offY = (computedH - renderH) / 2;

  return (
    <div
      style={{
        position: "relative",
        width,
        height: computedH,
        borderRadius: 18,
        overflow: "hidden",
        background: BRAND_FINANCE.stageSurface,
        border: `1px solid ${accentColor}55`,
        boxShadow: `0 22px 54px rgba(0, 0, 0, 0.62), 0 0 28px ${accentColor}1E`,
        opacity: interpolate(p, [0, 0.35], [0, 1], CLAMP),
        transform: `translateY(${interpolate(p, [0, 1], [18, 0], CLAMP)}px) scale(${interpolate(p, [0, 1], [0.97, 1], CLAMP)})`,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: offX,
          top: offY,
          width: renderW,
          height: renderH,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(FINANS_SCREEN.src)}
          style={{
            position: "absolute",
            left: -rect.x * scale,
            top: -rect.y * scale,
            width: FINANS_SCREEN.width * scale,
            height: FINANS_SCREEN.height * scale,
            display: "block",
          }}
        />
      </div>

      {label && (
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 12,
            padding: "4px 10px",
            borderRadius: 999,
            background: "rgba(4, 11, 20, 0.86)",
            border: `1px solid ${accentColor}66`,
            fontFamily: "Inter, sans-serif",
            fontSize: 13,
            fontWeight: 700,
            color: BRAND_FINANCE.turquoiseBright,
            letterSpacing: 0.6,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

