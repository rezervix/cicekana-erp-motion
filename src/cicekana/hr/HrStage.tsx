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
  BRAND_HR,
  CropRect,
  HR_PRIVACY_MASKS,
  HR_SCREENS,
  HrScreenKey,
  PrivacyMaskRect,
} from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const CAM_EASE = Easing.bezier(0.42, 0.04, 0.22, 1);

/**
 * Excludes the bottom-right "Daron AMA AI" floating widget (x >= 1130, y >= 696)
 * on both 1366x768 screenshots while keeping Row 4 (Ofis / Lojistik + Tamamlandı)
 * and all upper/right-side workspace elements cleanly visible.
 */
const CLEAN_UI_CLIP_POLYGON =
  "polygon(0px 0px, 1366px 0px, 1366px 696px, 1130px 696px, 1130px 768px, 0px 768px)";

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
 * Coordinate-locked localized privacy veil masking candidate first & last names ONLY.
 * Leaves star ratings, position titles, departments, and stage dropdowns crystal sharp.
 */
export const HrPrivacyVeilLayer: React.FC<{
  masks: readonly PrivacyMaskRect[];
}> = ({ masks }) => {
  if (masks.length === 0) return null;

  return (
    <>
      {masks.map((m, idx) => (
        <div
          key={idx}
          style={{
            position: "absolute",
            left: m.x,
            top: m.y,
            width: m.w,
            height: m.h,
            borderRadius: 6,
            background:
              "linear-gradient(90deg, rgba(12, 18, 22, 0.96) 0%, rgba(16, 24, 30, 0.94) 100%)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(148, 163, 184, 0.20)",
            boxShadow: "inset 0 0 6px rgba(4, 11, 20, 0.5)",
            display: "flex",
            alignItems: "center",
            padding: "0 7px",
            gap: 5,
            pointerEvents: "none",
          }}
        >
          <div
            style={{
              width: "54%",
              height: Math.max(6, Math.round(m.h * 0.28)),
              borderRadius: 999,
              background: "rgba(148, 163, 184, 0.34)",
            }}
          />
          <div
            style={{
              width: "30%",
              height: Math.max(6, Math.round(m.h * 0.28)),
              borderRadius: 999,
              background: "rgba(6, 182, 212, 0.26)",
            }}
          />
        </div>
      ))}
    </>
  );
};

interface HrStageProps {
  screen: HrScreenKey;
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
}

/**
 * Pure Real ERP Interface Stage (zero device mockups, zero color filters/LUTs).
 * Supports log-space pan/zoom, gentle velocity motion blur, optical rack focus
 * cutout, coordinate-locked candidate privacy masks, and AI-pill exclusion.
 */
export const HrStage: React.FC<HrStageProps> = ({
  screen,
  clip,
  keys,
  highlights = [],
  width = 1080,
  height = 612,
  enterDelay = 0,
  accentColor = BRAND_HR.cyan,
  fullBleed = true,
  showSpecSheen = true,
  enableMotionBlur = true,
  enableRackFocus = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const screenMeta = HR_SCREENS[screen];
  const masks = HR_PRIVACY_MASKS[screen];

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

  // Gentle velocity-reactive motion blur during sweeps (0px on holds)
  const dx =
    (rect.x + rect.w / 2 - (prevRect.x + prevRect.w / 2)) * scale;
  const dy =
    (rect.y + rect.h / 2 - (prevRect.y + prevRect.h / 2)) * scale;
  const dw = Math.abs(rect.w - prevRect.w) * scale;
  const speedPx = Math.hypot(dx, dy) + dw * 0.4;
  const motionBlurPx = enableMotionBlur
    ? interpolate(speedPx, [12, 52], [0, 1.15], CLAMP)
    : 0;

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

  const rackBlurPx = activeRackOp > 0.02 ? activeRackOp * 0.95 : 0;
  const totalBaseBlur = Math.max(motionBlurPx, rackBlurPx);

  const entryY = interpolate(enterP, [0, 1], [24, 0], CLAMP);
  const entryScale = interpolate(enterP, [0, 1], [0.97, 1], CLAMP);
  const entryOp = interpolate(enterP, [0, 0.35], [0, 1], CLAMP);
  const sheenPos = interpolate(frame - enterDelay, [10, 90], [-40, 140], CLAMP);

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
      <div
        style={{
          position: "absolute",
          left: -clip.x,
          top: -clip.y,
          width: screenMeta.width,
          height: screenMeta.height,
          clipPath: CLEAN_UI_CLIP_POLYGON,
        }}
      >
        <Img
          src={staticFile(screenMeta.src)}
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: screenMeta.width,
            height: screenMeta.height,
            display: "block",
          }}
        />
        <HrPrivacyVeilLayer masks={masks} />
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
        background: BRAND_HR.stageSurface,
        border: fullBleed ? "none" : `1px solid ${BRAND_HR.cardBorder}`,
        borderTop: fullBleed
          ? `1.5px solid ${accentColor}55`
          : `1px solid ${BRAND_HR.cardBorder}`,
        borderBottom: fullBleed
          ? `1.5px solid ${accentColor}55`
          : `1px solid ${BRAND_HR.cardBorder}`,
        boxShadow: fullBleed
          ? `0 28px 76px rgba(0, 0, 0, 0.72), 0 0 44px ${BRAND_HR.glow}`
          : `0 32px 84px rgba(0, 0, 0, 0.75), 0 0 0 1px ${accentColor}26, 0 0 42px ${BRAND_HR.glow}`,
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
          width: screenMeta.width,
          height: screenMeta.height,
          transformOrigin: "0 0",
          transform: planeTransform,
        }}
      >
        {renderClippedScreen(totalBaseBlur)}

        {/* Crisp Unblurred Cutout inside active spotlight */}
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
          const pulse = 0.92 + 0.08 * Math.sin((frame - h.from) / 6);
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
                  ? `0 0 0 9999px rgba(4, 11, 20, ${0.34 * op}), 0 0 ${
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
      </div>

      {/* Subtle architectural specular sweep */}
      {showSpecSheen && sheenPos > -35 && sheenPos < 135 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `linear-gradient(110deg, transparent ${
              sheenPos - 18
            }%, rgba(255, 255, 255, 0.04) ${sheenPos}%, transparent ${
              sheenPos + 18
            }%)`,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

interface HrScreenSliceProps {
  screen: HrScreenKey;
  rect: CropRect;
  width: number;
  height?: number;
  accentColor?: string;
  enterFrame?: number;
  label?: string;
}

/**
 * High-clarity layered detail frame displaying an exact cropped region of
 * İnsan Kaynakları.png or Personel Talep Merkezi.png with candidate PII masked
 * and Daron AMA AI corner excluded.
 */
export const HrScreenSlice: React.FC<HrScreenSliceProps> = ({
  screen,
  rect,
  width,
  height,
  accentColor = BRAND_HR.cyan,
  enterFrame = 0,
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const screenMeta = HR_SCREENS[screen];
  const masks = HR_PRIVACY_MASKS[screen];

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
        background: BRAND_HR.stageSurface,
        border: `1.5px solid ${accentColor}66`,
        boxShadow: `0 24px 60px rgba(0, 0, 0, 0.65), 0 0 32px ${BRAND_HR.glow}`,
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
            clipPath: CLEAN_UI_CLIP_POLYGON,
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
          <HrPrivacyVeilLayer masks={masks} />
        </div>
      </div>

      {label && (
        <div
          style={{
            position: "absolute",
            top: 12,
            left: 14,
            padding: "5px 14px",
            borderRadius: 999,
            background: "rgba(4, 11, 20, 0.90)",
            border: `1px solid ${accentColor}77`,
            boxShadow: `0 0 18px ${BRAND_HR.glow}`,
            fontFamily: "Inter, sans-serif",
            fontSize: 14,
            fontWeight: 700,
            color: BRAND_HR.cyanBright,
            letterSpacing: 0.4,
          }}
        >
          {label}
        </div>
      )}
    </div>
  );
};

