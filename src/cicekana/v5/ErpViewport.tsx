import React from "react";
import { Easing, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_V5, CropRect, FONT_UI, SRC_H, SRC_W } from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM_EASE = Easing.bezier(0.55, 0.05, 0.25, 1);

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
  label?: string;
}

function interpolateCamera(frame: number, keys: readonly CamKey[]): CropRect {
  if (keys.length === 0) return { x: 0, y: 0, w: SRC_W, h: SRC_H };
  if (frame <= keys[0].f) return keys[0].r;

  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame <= b.f) {
      const span = Math.max(1, b.f - a.f);
      const t = CAM_EASE((frame - a.f) / span);
      const lerp = (p: number, q: number) => p + (q - p) * t;
      // Log-space scale interpolation prevents zoom speed warping
      const lw = Math.exp(lerp(Math.log(a.r.w), Math.log(b.r.w)));
      const lh = Math.exp(lerp(Math.log(a.r.h), Math.log(b.r.h)));
      const cx = lerp(a.r.x + a.r.w / 2, b.r.x + b.r.w / 2);
      const cy = lerp(a.r.y + a.r.h / 2, b.r.y + b.r.h / 2);
      return { x: cx - lw / 2, y: cy - lh / 2, w: lw, h: lh };
    }
  }
  return keys[keys.length - 1].r;
}

interface ErpViewportProps {
  src: string;
  moduleTitle: string;
  statusTag?: string;
  statusColor?: string;
  clip: CropRect;
  keys: readonly CamKey[];
  highlights?: readonly FocusHighlight[];
  width?: number;
  height?: number;
  enterDelay?: number;
  accentColor?: string;
  subtlePerspective?: boolean;
}

/**
 * Large-format high-readability ERP screen stage for 9:16 mobile video.
 * Displays real 1366x768 screenshots directly inside a sleek thin-bezel window
 * with smooth log-space pan/zoom and coordinate-locked focus spotlights.
 */
export const ErpViewport: React.FC<ErpViewportProps> = ({
  src,
  moduleTitle,
  statusTag,
  statusColor = BRAND_V5.emerald,
  clip,
  keys,
  highlights = [],
  width = 988,
  height = 770,
  enterDelay = 0,
  accentColor = BRAND_V5.emerald,
  subtlePerspective = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const barH = 44;
  const viewW = width;
  const viewH = height - barH;

  const enterP = spring({
    frame: frame - enterDelay,
    fps,
    config: { damping: 24, stiffness: 150, mass: 0.9 },
  });

  const rect = interpolateCamera(frame, keys);
  const scale = Math.min(viewW / rect.w, viewH / rect.h);

  // Keep camera strictly inside clean clip boundaries (never exposing demo bar / AI pill)
  const clampAxis = (center: number, visibleSpan: number, min: number, span: number) =>
    visibleSpan >= span
      ? min + span / 2
      : Math.min(Math.max(center, min + visibleSpan / 2), min + span - visibleSpan / 2);

  const cx = clampAxis(rect.x + rect.w / 2, viewW / scale, clip.x, clip.w);
  const cy = clampAxis(rect.y + rect.h / 2, viewH / scale, clip.y, clip.h);
  const tx = viewW / 2 - cx * scale;
  const ty = viewH / 2 - cy * scale;

  // Very gentle optical entrance tilt that settles to flat 0deg for razor-sharp reading
  const tiltX = subtlePerspective ? interpolate(enterP, [0, 1], [3.2, 0], CLAMP) : 0;
  const entryY = interpolate(enterP, [0, 1], [36, 0], CLAMP);
  const entryScale = interpolate(enterP, [0, 1], [0.96, 1], CLAMP);
  const entryOp = interpolate(enterP, [0, 0.35], [0, 1], CLAMP);

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 22,
        overflow: "hidden",
        background: BRAND_V5.canvas,
        border: `1.5px solid ${accentColor}44`,
        boxShadow: `
          0 32px 80px rgba(0, 0, 0, 0.72),
          0 0 0 1px rgba(255, 255, 255, 0.06),
          0 0 42px ${accentColor}1E
        `,
        transform: `perspective(1600px) rotateX(${tiltX}deg) translateY(${entryY}px) scale(${entryScale})`,
        opacity: entryOp,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Slim Native ERP Window Bar */}
      <div
        style={{
          height: barH,
          flexShrink: 0,
          padding: "0 20px",
          background: "#0B1210",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          fontFamily: FONT_UI,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              width: 9,
              height: 9,
              borderRadius: "50%",
              background: accentColor,
              boxShadow: `0 0 10px ${accentColor}`,
            }}
          />
          <span
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: 0.9,
              color: BRAND_V5.textMuted,
            }}
          >
            ÇİÇEKANA ERP
          </span>
          <span style={{ color: "rgba(255,255,255,0.22)", fontSize: 15 }}>•</span>
          <span
            style={{
              fontSize: 16,
              fontWeight: 600,
              color: BRAND_V5.textPrimary,
            }}
          >
            {moduleTitle}
          </span>
        </div>

        {statusTag && (
          <div
            style={{
              fontSize: 14,
              fontWeight: 700,
              color: statusColor,
              padding: "4px 12px",
              borderRadius: 999,
              background: `${statusColor}1A`,
              border: `1px solid ${statusColor}44`,
            }}
          >
            {statusTag}
          </div>
        )}
      </div>

      {/* Real Screenshot Viewport */}
      <div
        style={{
          position: "relative",
          width: viewW,
          height: viewH,
          overflow: "hidden",
          background: "#080C0A",
        }}
      >
        <div
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: SRC_W,
            height: SRC_H,
            transformOrigin: "0 0",
            transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
          }}
        >
          {/* Clipped real screenshot layer */}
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
              src={staticFile(src)}
              style={{
                position: "absolute",
                left: -clip.x,
                top: -clip.y,
                width: SRC_W,
                height: SRC_H,
                display: "block",
              }}
            />
          </div>

          {/* Coordinate-locked Focus Rings */}
          {highlights.map((h, i) => {
            const end = h.to ?? 99999;
            const op = interpolate(
              frame,
              [h.from, h.from + 7, end, end + 7],
              [0, 1, 1, 0],
              CLAMP
            );
            if (op <= 0.01) return null;

            const settle = interpolate(frame, [h.from, h.from + 12], [8, 0], {
              ...CLAMP,
              easing: Easing.out(Easing.cubic),
            });
            const pulse = 0.88 + 0.12 * Math.sin((frame - h.from) / 5);
            const pad = 4 + settle;
            const strokeColor = h.color ?? accentColor;

            return (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: h.r.x - pad,
                  top: h.r.y - pad,
                  width: h.r.w + pad * 2,
                  height: h.r.h + pad * 2,
                  borderRadius: 12 / scale + 4,
                  border: `${3.2 / scale}px solid ${strokeColor}`,
                  boxShadow: h.dimOutside
                    ? `0 0 0 9999px rgba(4, 8, 7, ${0.42 * op}), 0 0 ${18 / scale}px ${strokeColor}88`
                    : `0 0 ${16 / scale}px ${strokeColor}88, inset 0 0 ${12 / scale}px ${strokeColor}22`,
                  opacity: op * pulse,
                  pointerEvents: "none",
                }}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

