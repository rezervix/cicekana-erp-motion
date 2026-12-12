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
  BRAND_CUSTOMERS,
  CropRect,
  CUSTOMER_SCREENS,
  CustomerScreenKey,
  PRIVACY_MASKS,
  PrivacyMaskRect,
} from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM_EASE = Easing.bezier(0.42, 0.04, 0.22, 1);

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

export interface TabClickCursor {
  x: number;
  y: number;
  from: number;
  clickAt: number;
  to: number;
}

function interpolateCamera(
  frame: number,
  keys: readonly CamKey[],
  screenW: number,
  screenH: number
): CropRect {
  if (keys.length === 0) {
    return { x: 0, y: 0, w: screenW, h: screenH };
  }
  if (frame <= keys[0].f) return keys[0].r;

  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame <= b.f) {
      const span = Math.max(1, b.f - a.f);
      const t = CAM_EASE((frame - a.f) / span);
      const lerp = (p: number, q: number) => p + (q - p) * t;
      // Log-space scale interpolation ensures optically uniform zoom speed
      const lw = Math.exp(lerp(Math.log(a.r.w), Math.log(b.r.w)));
      const lh = Math.exp(lerp(Math.log(a.r.h), Math.log(b.r.h)));
      const cx = lerp(a.r.x + a.r.w / 2, b.r.x + b.r.w / 2);
      const cy = lerp(a.r.y + a.r.h / 2, b.r.y + b.r.h / 2);
      return { x: cx - lw / 2, y: cy - lh / 2, w: lw, h: lh };
    }
  }
  return keys[keys.length - 1].r;
}

/**
 * Separate Remotion privacy layer masking PII (full names, company names,
 * phones, emails, street addresses) directly inside the 1366x768 coordinate plane
 * without modifying original ERP PNG assets.
 */
export const PrivacyVeilLayer: React.FC<{
  masks: readonly PrivacyMaskRect[];
}> = ({ masks }) => {
  return (
    <>
      {masks.map((m, idx) => {
        const isContact = m.kind === "phone" || m.kind === "email";
        const barColor = isContact
          ? "rgba(6, 182, 212, 0.34)"
          : m.kind === "address"
          ? "rgba(148, 163, 184, 0.26)"
          : "rgba(148, 163, 184, 0.30)";

        return (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: m.x,
              top: m.y,
              width: m.w,
              height: m.h,
              borderRadius: 5,
              background:
                "linear-gradient(90deg, rgba(8, 20, 32, 0.96) 0%, rgba(12, 29, 46, 0.95) 100%)",
              backdropFilter: "blur(7px)",
              border: `1px solid ${
                isContact
                  ? "rgba(6, 182, 212, 0.30)"
                  : "rgba(148, 163, 184, 0.18)"
              }`,
              boxShadow: "inset 0 0 8px rgba(4, 11, 20, 0.55)",
              display: "flex",
              alignItems: "center",
              padding: "0 6px",
              gap: 5,
              pointerEvents: "none",
            }}
          >
            {/* Subtle skeleton privacy indicator bar */}
            <div
              style={{
                width: "68%",
                height: Math.max(5, Math.round(m.h * 0.26)),
                borderRadius: 999,
                background: barColor,
              }}
            />
            <div
              style={{
                width: "18%",
                height: Math.max(5, Math.round(m.h * 0.26)),
                borderRadius: 999,
                background: isContact
                  ? "rgba(0, 194, 209, 0.28)"
                  : "rgba(148, 163, 184, 0.18)",
              }}
            />
          </div>
        );
      })}
    </>
  );
};

interface CustomerStageProps {
  screen: CustomerScreenKey;
  clip: CropRect;
  keys: readonly CamKey[];
  highlights?: readonly FocusHighlight[];
  width?: number;
  height?: number;
  enterDelay?: number;
  accentColor?: string;
  fullBleed?: boolean;
  showSpecSheen?: boolean;
  enableMotionBlur?: boolean;
  enableRackFocus?: boolean;
  tabCursor?: TabClickCursor;
}

/**
 * Pure architectural Real ERP Interface Stage (zero device mockups).
 * Features log-space pan/zoom, velocity-reactive motion blur, optical rack focus
 * with sharp unblurred cutout, and coordinate-locked privacy masking.
 */
export const CustomerStage: React.FC<CustomerStageProps> = ({
  screen,
  clip,
  keys,
  highlights = [],
  width = 1080,
  height = 616,
  enterDelay = 0,
  accentColor = BRAND_CUSTOMERS.cyan,
  fullBleed = true,
  showSpecSheen = true,
  enableMotionBlur = true,
  enableRackFocus = true,
  tabCursor,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const screenMeta = CUSTOMER_SCREENS[screen];
  const masks = PRIVACY_MASKS[screen];

  const enterP = spring({
    frame: frame - enterDelay,
    fps,
    config: { damping: 22, stiffness: 165, mass: 0.85 },
  });

  const rect = interpolateCamera(
    frame,
    keys,
    screenMeta.width,
    screenMeta.height
  );
  const prevRect = interpolateCamera(
    Math.max(0, frame - 1),
    keys,
    screenMeta.width,
    screenMeta.height
  );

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

  // Optical velocity-driven motion blur during fast camera sweeps (0px on holds)
  const dx =
    (rect.x + rect.w / 2 - (prevRect.x + prevRect.w / 2)) * scale;
  const dy =
    (rect.y + rect.h / 2 - (prevRect.y + prevRect.h / 2)) * scale;
  const dw = Math.abs(rect.w - prevRect.w) * scale;
  const speedPx = Math.hypot(dx, dy) + dw * 0.45;
  const motionBlurPx = enableMotionBlur
    ? interpolate(speedPx, [10, 48], [0, 1.5], CLAMP)
    : 0;

  // Determine strongest active dimOutside highlight for optical rack focus
  let activeRackRect: CropRect | null = null;
  let activeRackOp = 0;
  if (enableRackFocus) {
    for (const h of highlights) {
      if (!h.dimOutside) continue;
      const end = h.to ?? 99999;
      const op = interpolate(
        frame,
        [h.from, h.from + 7, end, end + 7],
        [0, 1, 1, 0],
        CLAMP
      );
      if (op > activeRackOp) {
        activeRackOp = op;
        activeRackRect = h.r;
      }
    }
  }

  const rackBlurPx = activeRackOp > 0.02 ? activeRackOp * 1.1 : 0;
  const totalBaseBlur = Math.max(motionBlurPx, rackBlurPx);

  const entryY = interpolate(enterP, [0, 1], [28, 0], CLAMP);
  const entryScale = interpolate(enterP, [0, 1], [0.965, 1], CLAMP);
  const entryOp = interpolate(enterP, [0, 0.35], [0, 1], CLAMP);
  const sheenPos = interpolate(frame - enterDelay, [10, 92], [-40, 140], CLAMP);

  const planeTransform = `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`;

  const renderClippedScreen = (blurPx: number) => (
    <div
      style={{
        position: "absolute",
        left: clip.x,
        top: clip.y,
        width: clip.w,
        height: clip.h,
        overflow: "hidden",
        filter: blurPx > 0.05 ? `blur(${blurPx.toFixed(2)}px)` : undefined,
      }}
    >
      <Img
        src={staticFile(screenMeta.src)}
        style={{
          position: "absolute",
          left: -clip.x,
          top: -clip.y,
          width: screenMeta.width,
          height: screenMeta.height,
          display: "block",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: -clip.x,
          top: -clip.y,
          width: screenMeta.width,
          height: screenMeta.height,
        }}
      >
        <PrivacyVeilLayer masks={masks} />
      </div>
    </div>
  );

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        borderRadius: fullBleed ? 0 : 20,
        overflow: "hidden",
        background: BRAND_CUSTOMERS.stageSurface,
        border: fullBleed
          ? "none"
          : `1px solid ${BRAND_CUSTOMERS.borderHairline}`,
        borderTop: fullBleed
          ? `1.5px solid ${accentColor}55`
          : `1px solid ${BRAND_CUSTOMERS.borderHairline}`,
        borderBottom: fullBleed
          ? `1.5px solid ${accentColor}55`
          : `1px solid ${BRAND_CUSTOMERS.borderHairline}`,
        boxShadow: fullBleed
          ? `0 28px 80px rgba(0, 0, 0, 0.72), 0 0 48px ${BRAND_CUSTOMERS.glow}`
          : `0 32px 84px rgba(0, 0, 0, 0.75), 0 0 0 1px ${accentColor}26, 0 0 42px ${BRAND_CUSTOMERS.glow}`,
        transform: `translateY(${entryY}px) scale(${entryScale})`,
        opacity: entryOp,
      }}
    >
      {/* Base Transformed Real Screenshot Plane (with Privacy Layer) */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: screenMeta.width,
          height: screenMeta.height,
          transformOrigin: "0 0",
          transform: planeTransform,
        }}
      >
        {renderClippedScreen(totalBaseBlur)}

        {/* Rack Focus Crisp Unblurred Cutout inside active spotlight */}
        {activeRackRect && activeRackOp > 0.02 && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              clipPath: `inset(${activeRackRect.y - 2}px ${
                screenMeta.width - (activeRackRect.x + activeRackRect.w + 2)
              }px ${
                screenMeta.height - (activeRackRect.y + activeRackRect.h + 2)
              }px ${activeRackRect.x - 2}px round 10px)`,
              opacity: activeRackOp,
              pointerEvents: "none",
            }}
          >
            {renderClippedScreen(motionBlurPx)}
          </div>
        )}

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
                  ? `0 0 0 9999px rgba(4, 11, 20, ${0.36 * op}), 0 0 ${
                      18 / scale
                    }px ${strokeColor}88`
                  : `0 0 ${14 / scale}px ${strokeColor}80, inset 0 0 ${
                      10 / scale
                    }px ${strokeColor}22`,
                opacity: op * pulse,
                pointerEvents: "none",
              }}
            />
          );
        })}

        {/* Optional authentic UI tab-click pointer pulse */}
        {tabCursor &&
          frame >= tabCursor.from &&
          frame <= tabCursor.to && (
            <TabCursorOverlay cursor={tabCursor} scale={scale} />
          )}
      </div>

      {/* Ultra-restrained optical light sweep */}
      {showSpecSheen && sheenPos > -35 && sheenPos < 135 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(110deg, transparent ${
              sheenPos - 18
            }%, rgba(255, 255, 255, 0.045) ${sheenPos}%, transparent ${
              sheenPos + 18
            }%)`,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

const TabCursorOverlay: React.FC<{ cursor: TabClickCursor; scale: number }> = ({
  cursor,
  scale,
}) => {
  const frame = useCurrentFrame();
  const enterOp = interpolate(
    frame,
    [cursor.from, cursor.from + 6, cursor.to - 6, cursor.to],
    [0, 1, 1, 0],
    CLAMP
  );
  const offset = interpolate(
    frame,
    [cursor.from, cursor.clickAt - 2],
    [22, 0],
    {
      ...CLAMP,
      easing: Easing.out(Easing.cubic),
    }
  );
  const pressScale = interpolate(
    frame,
    [cursor.clickAt - 3, cursor.clickAt, cursor.clickAt + 5],
    [1, 0.82, 1],
    CLAMP
  );
  const rippleProgress = interpolate(
    frame,
    [cursor.clickAt, cursor.clickAt + 14],
    [0, 1],
    CLAMP
  );
  const inv = 1 / Math.max(0.5, scale);

  return (
    <div
      style={{
        position: "absolute",
        left: cursor.x + offset,
        top: cursor.y + offset * 0.7,
        opacity: enterOp,
        pointerEvents: "none",
        transformOrigin: "0 0",
        transform: `scale(${inv * pressScale})`,
      }}
    >
      {/* Click Ripple */}
      {frame >= cursor.clickAt && rippleProgress < 1 && (
        <div
          style={{
            position: "absolute",
            left: -20,
            top: -20,
            width: 40,
            height: 40,
            borderRadius: "50%",
            border: `2px solid ${BRAND_CUSTOMERS.cyanBright}`,
            transform: `scale(${0.4 + rippleProgress * 1.4})`,
            opacity: 1 - rippleProgress,
          }}
        />
      )}
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path
          d="M4 3L20 11L13 13.5L10.5 20.5L4 3Z"
          fill={BRAND_CUSTOMERS.textPrimary}
          stroke={BRAND_CUSTOMERS.canvas}
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

interface CustomerScreenSliceProps {
  screen: CustomerScreenKey;
  rect: CropRect;
  width: number;
  height?: number;
  accentColor?: string;
  enterFrame?: number;
  label?: string;
}

/**
 * High-clarity layered detail card displaying an exact cropped region of a real
 * Müşteriler screenshot with Coordinate-Locked Privacy Masks applied.
 */
export const CustomerScreenSlice: React.FC<CustomerScreenSliceProps> = ({
  screen,
  rect,
  width,
  height,
  accentColor = BRAND_CUSTOMERS.cyan,
  enterFrame = 0,
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const screenMeta = CUSTOMER_SCREENS[screen];
  const masks = PRIVACY_MASKS[screen];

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
        background: BRAND_CUSTOMERS.stageSurface,
        border: `1px solid ${accentColor}55`,
        boxShadow: `0 22px 54px rgba(0, 0, 0, 0.62), 0 0 28px ${BRAND_CUSTOMERS.glow}`,
        opacity: interpolate(p, [0, 0.35], [0, 1], CLAMP),
        transform: `translateY(${interpolate(
          p,
          [0, 1],
          [18, 0],
          CLAMP
        )}px) scale(${interpolate(p, [0, 1], [0.97, 1], CLAMP)})`,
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
        <div
          style={{
            position: "absolute",
            left: -rect.x * scale,
            top: -rect.y * scale,
            width: screenMeta.width,
            height: screenMeta.height,
            transformOrigin: "0 0",
            transform: `scale(${scale})`,
          }}
        >
          <Img
            src={staticFile(screenMeta.src)}
            style={{
              width: screenMeta.width,
              height: screenMeta.height,
              display: "block",
            }}
          />
          <PrivacyVeilLayer masks={masks} />
        </div>
      </div>

      {label && (
        <div
          style={{
            position: "absolute",
            top: 10,
            right: 12,
            padding: "4px 10px",
            borderRadius: 999,
            background: "rgba(4, 11, 20, 0.88)",
            border: `1px solid ${accentColor}66`,
            fontFamily: "Inter, sans-serif",
            fontSize: 13,
            fontWeight: 700,
            color: BRAND_CUSTOMERS.cyanBright,
            letterSpacing: 0.6,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

