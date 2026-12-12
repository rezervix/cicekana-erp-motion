import React from "react";
import {
  TransitionPresentation,
  TransitionPresentationComponentProps,
} from "@remotion/transitions";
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
  BRAND_TOUR,
  DISCLAIMER_TOUR,
  FONT_TOUR_DISPLAY,
  FONT_TOUR_UI,
  OFFICIAL_LOGO_TOUR,
  SCREEN_NATIVE,
} from "./theme";

export const CLAMP = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

/**
 * Official Çiçekana ERP Logo — uses original PNG file with exact aspect ratio
 * and original colors untouched.
 */
export const OfficialTourLogo: React.FC<{
  width?: number;
}> = ({ width = 180 }) => {
  const scale = width / OFFICIAL_LOGO_TOUR.crop.w;
  const height = Math.round(OFFICIAL_LOGO_TOUR.crop.h * scale);

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        flexShrink: 0,
      }}
    >
      <Img
        src={staticFile(OFFICIAL_LOGO_TOUR.src)}
        style={{
          position: "absolute",
          left: -OFFICIAL_LOGO_TOUR.crop.x * scale,
          top: -OFFICIAL_LOGO_TOUR.crop.y * scale,
          width: OFFICIAL_LOGO_TOUR.width * scale,
          height: OFFICIAL_LOGO_TOUR.height * scale,
          display: "block",
        }}
      />
    </div>
  );
};

/**
 * Pure White (#FFFFFF) corporate background with subtle #F8FAFC / #E2E8F0 architectural lines,
 * top navigation strip with official logo & scene counter, and subtle bottom compliance note.
 */
export const TourWhiteBackdrop: React.FC<{
  sceneNumber?: number;
  totalScenes?: number;
  moduleTag?: string;
  hideChrome?: boolean;
}> = ({
  sceneNumber = 1,
  totalScenes = 13,
  moduleTag = "TUR FİRMALARI VE TUR OPERATÖRLERİ İÇİN KURUMSAL ERP",
  hideChrome = false,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: BRAND_TOUR.white,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle architectural background wash on pure white */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${BRAND_TOUR.bgSoft} 0%, ${BRAND_TOUR.white} 38%, ${BRAND_TOUR.white} 100%)`,
        }}
      />

      {/* Minimal fine architectural grid lines */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.35,
          backgroundImage: `linear-gradient(to right, #E2E8F0 1px, transparent 1px),
                            linear-gradient(to bottom, #E2E8F0 1px, transparent 1px)`,
          backgroundSize: "96px 96px",
        }}
      />

      {/* Top cyan hairline accent */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 4,
          background: `linear-gradient(90deg, ${BRAND_TOUR.petrolDeep} 0%, ${BRAND_TOUR.cyan} 50%, ${BRAND_TOUR.cyanSecondary} 100%)`,
        }}
      />

      {!hideChrome && (
        <>
          {/* Top Corporate Bar */}
          <div
            style={{
              position: "absolute",
              top: 4,
              left: 64,
              right: 64,
              height: 62,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              borderBottom: `1px solid ${BRAND_TOUR.borderLight}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <OfficialTourLogo width={132} />
              <div
                style={{
                  width: 1,
                  height: 22,
                  backgroundColor: BRAND_TOUR.borderLight,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_TOUR_UI,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 1.5,
                  color: BRAND_TOUR.textSecondary,
                }}
              >
                {moduleTag}
              </span>
            </div>

            {/* Scene Progress Dots */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                {Array.from({ length: totalScenes }).map((_, idx) => {
                  const isCurrent = idx + 1 === sceneNumber;
                  const isPast = idx + 1 < sceneNumber;
                  return (
                    <div
                      key={idx}
                      style={{
                        width: isCurrent ? 24 : 7,
                        height: 6,
                        borderRadius: 999,
                        backgroundColor: isCurrent
                          ? BRAND_TOUR.cyan
                          : isPast
                            ? BRAND_TOUR.petrolDeep
                            : BRAND_TOUR.borderLight,
                      }}
                    />
                  );
                })}
              </div>
              <span
                style={{
                  fontFamily: FONT_TOUR_UI,
                  fontSize: 13,
                  fontWeight: 700,
                  color: BRAND_TOUR.textSecondary,
                  letterSpacing: 0.8,
                }}
              >
                {String(sceneNumber).padStart(2, "0")} / {String(totalScenes).padStart(2, "0")}
              </span>
            </div>
          </div>

          {/* Bottom Disclaimer */}
          <div
            style={{
              position: "absolute",
              bottom: 12,
              left: 64,
              right: 64,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              fontFamily: FONT_TOUR_UI,
              fontSize: 12.5,
              fontWeight: 500,
              color: BRAND_TOUR.textSecondary,
            }}
          >
            <span>{DISCLAIMER_TOUR}</span>
            <span style={{ color: BRAND_TOUR.petrolDeep, fontWeight: 600 }}>
              Çiçekana ERP · Tur Firmaları & Seyahat Operasyonları
            </span>
          </div>
        </>
      )}
    </div>
  );
};

export interface HeaderPillItem {
  label: string;
  activeFrom?: number;
  activeTo?: number;
}

/**
 * Clean top header band placed above the ERP screenshot stage (top: 74..176)
 * so text never obscures the product UI.
 */
export const TourTopHeader: React.FC<{
  kicker: string;
  headline: string;
  subtitle?: string;
  pills?: readonly HeaderPillItem[];
}> = ({ kicker, headline, subtitle, pills = [] }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 185, mass: 0.8 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top: 74,
        left: 64,
        right: 64,
        height: 102,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 24,
        zIndex: 20,
        opacity: interpolate(enterP, [0, 0.4], [0, 1], CLAMP),
        transform: `translateY(${interpolate(enterP, [0, 1], [14, 0], CLAMP)}px)`,
      }}
    >
      {/* Left: Kicker + Main Headline + Subtitle */}
      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "4px 12px",
              borderRadius: 999,
              backgroundColor: BRAND_TOUR.bgSoft,
              border: `1px solid ${BRAND_TOUR.cyanBorder}`,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: BRAND_TOUR.cyan,
              }}
            />
            <span
              style={{
                fontFamily: FONT_TOUR_UI,
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: BRAND_TOUR.petrolDeep,
              }}
            >
              {kicker}
            </span>
          </div>
          {subtitle && (
            <span
              style={{
                fontFamily: FONT_TOUR_UI,
                fontSize: 14.5,
                fontWeight: 500,
                color: BRAND_TOUR.textSecondary,
              }}
            >
              {subtitle}
            </span>
          )}
        </div>

        <div
          style={{
            fontFamily: FONT_TOUR_DISPLAY,
            fontSize: 28,
            fontWeight: 800,
            letterSpacing: -0.7,
            lineHeight: 1.15,
            color: BRAND_TOUR.textPrimary,
            whiteSpace: "nowrap",
          }}
        >
          {headline}
        </div>
      </div>

      {/* Right: Focus Pills */}
      {pills.length > 0 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            flexWrap: "nowrap",
            justifyContent: "flex-end",
            flexShrink: 0,
          }}
        >
          {pills.map((pill, idx) => {
            const pillP = spring({
              frame: frame - (6 + idx * 5),
              fps,
              config: { damping: 22, stiffness: 180 },
            });
            const isActive =
              pill.activeFrom !== undefined
                ? frame >= pill.activeFrom &&
                  (pill.activeTo === undefined || frame <= pill.activeTo)
                : idx === 0;

            return (
              <div
                key={idx}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  padding: "9px 15px",
                  borderRadius: 12,
                  backgroundColor: isActive
                    ? BRAND_TOUR.petrolDeep
                    : BRAND_TOUR.bgSoft,
                  border: `1.5px solid ${
                    isActive ? BRAND_TOUR.cyan : BRAND_TOUR.borderLight
                  }`,
                  boxShadow: isActive
                    ? "0 8px 20px rgba(6, 182, 212, 0.16)"
                    : "none",
                  opacity: interpolate(pillP, [0, 0.4], [0, 1], CLAMP),
                  transform: `translateY(${interpolate(pillP, [0, 1], [10, 0], CLAMP)}px)`,
                }}
              >
                <span
                  style={{
                    width: 7,
                    height: 7,
                    borderRadius: "50%",
                    backgroundColor: isActive
                      ? BRAND_TOUR.cyan
                      : BRAND_TOUR.textSecondary,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_TOUR_UI,
                    fontSize: 14,
                    fontWeight: 700,
                    color: isActive ? BRAND_TOUR.white : BRAND_TOUR.textPrimary,
                    whiteSpace: "nowrap",
                  }}
                >
                  {pill.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export interface CameraKeyframe {
  at: number;
  cx: number; // Target center X in 1366x768 native coords
  cy: number; // Target center Y in 1366x768 native coords
  scale: number; // Zoom multiplier (1.0 = full screen fit)
}

export function evaluateCamera(
  frame: number,
  keyframes: readonly CameraKeyframe[]
): { cx: number; cy: number; scale: number } {
  if (keyframes.length === 0) {
    return { cx: 683, cy: 384, scale: 1 };
  }
  if (keyframes.length === 1 || frame <= keyframes[0].at) {
    return keyframes[0];
  }
  const last = keyframes[keyframes.length - 1];
  if (frame >= last.at) {
    return last;
  }

  for (let i = 0; i < keyframes.length - 1; i++) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (frame >= a.at && frame <= b.at) {
      const span = Math.max(1, b.at - a.at);
      const raw = (frame - a.at) / span;
      const t = Easing.inOut(Easing.cubic)(Math.min(1, Math.max(0, raw)));
      return {
        cx: a.cx + (b.cx - a.cx) * t,
        cy: a.cy + (b.cy - a.cy) * t,
        scale: a.scale + (b.scale - a.scale) * t,
      };
    }
  }
  return last;
}

export interface ScreenHighlightBox {
  x: number;
  y: number;
  w: number;
  h: number;
  step?: number;
  label?: string;
  labelPosition?: "top" | "bottom" | "right";
  from?: number;
  to?: number;
  color?: string;
}

/**
 * Renders a 1366x768 real ERP screenshot inside a clean, device-free architectural viewport
 * on the white background, preserving exact aspect ratio and real screen data untouched,
 * while locking numbered or labeled highlight frames to exact UI coordinates.
 */
export const TourScreenViewport: React.FC<{
  src: string;
  stageRect?: { left: number; top: number; width: number; height: number };
  cameraKeyframes?: readonly CameraKeyframe[];
  highlights?: readonly ScreenHighlightBox[];
  maxSafeY?: number;
  children?: React.ReactNode;
}> = ({
  src,
  stageRect = { left: 64, top: 184, width: 1792, height: 846 },
  cameraKeyframes = [{ at: 0, cx: 683, cy: 375, scale: 1 }],
  highlights = [],
  maxSafeY = 768,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cam = evaluateCamera(frame, cameraKeyframes);

  const baseScale = Math.min(
    stageRect.width / SCREEN_NATIVE.width,
    stageRect.height / Math.min(SCREEN_NATIVE.height, maxSafeY)
  );
  const totalScale = baseScale * cam.scale;

  // Clamp camera center so the viewport never shows outside [0..1366] x [0..maxSafeY]
  const visibleHalfW = stageRect.width / (2 * totalScale);
  const visibleHalfH = stageRect.height / (2 * totalScale);

  const minCx = Math.min(683, visibleHalfW);
  const maxCx = Math.max(683, SCREEN_NATIVE.width - visibleHalfW);
  const clampedCx = Math.min(maxCx, Math.max(minCx, cam.cx));

  const effectiveH = Math.min(SCREEN_NATIVE.height, maxSafeY);
  const minCy = Math.min(effectiveH / 2, visibleHalfH);
  const maxCy = Math.max(effectiveH / 2, effectiveH - visibleHalfH);
  const clampedCy = Math.min(maxCy, Math.max(minCy, cam.cy));

  const translateX = stageRect.width / 2 - clampedCx * totalScale;
  const translateY = stageRect.height / 2 - clampedCy * totalScale;

  return (
    <div
      style={{
        position: "absolute",
        left: stageRect.left,
        top: stageRect.top,
        width: stageRect.width,
        height: stageRect.height,
        borderRadius: 18,
        backgroundColor: BRAND_TOUR.white,
        border: `1.5px solid ${BRAND_TOUR.borderLight}`,
        boxShadow: BRAND_TOUR.shadowElevated,
        overflow: "hidden",
      }}
    >
      {/* Native 1366x768 Coordinate Space Container */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: SCREEN_NATIVE.width,
          height: SCREEN_NATIVE.height,
          transformOrigin: "0 0",
          transform: `translate3d(${translateX}px, ${translateY}px, 0) scale(${totalScale})`,
        }}
      >
        {/* Base Screenshot Image (aspect ratio and real UI data strictly preserved) */}
        <Img
          src={staticFile(src)}
          style={{
            width: SCREEN_NATIVE.width,
            height: SCREEN_NATIVE.height,
            display: "block",
          }}
        />

        {/* Universal shield over bottom-right floating AI button (x=1125..1366, y=716..768) */}
        <div
          style={{
            position: "absolute",
            left: 1125,
            top: 716,
            width: 241,
            height: 52,
            borderRadius: 22,
            backgroundColor: "#F8FAFC",
          }}
        />

        {/* Animated Focus Highlights in Native 1366x768 Space */}
        {highlights.map((box, idx) => {
          const from = box.from ?? 0;
          const to = box.to ?? 99999;
          if (frame < from - 4 || frame > to + 12) return null;

          const enter = spring({
            frame: frame - from,
            fps,
            config: { damping: 22, stiffness: 185, mass: 0.75 },
          });
          const exit =
            box.to !== undefined
              ? interpolate(frame, [to, to + 10], [1, 0], CLAMP)
              : 1;
          const op = interpolate(enter, [0, 0.35], [0, 1], CLAMP) * exit;
          const color = box.color ?? BRAND_TOUR.cyan;
          const labelPos = box.labelPosition ?? "top";

          return (
            <div
              key={idx}
              style={{
                position: "absolute",
                left: box.x,
                top: box.y,
                width: box.w,
                height: box.h,
                borderRadius: 12,
                border: `2.5px solid ${color}`,
                backgroundColor: "rgba(6, 182, 212, 0.05)",
                boxShadow: "0 0 0 3px rgba(6, 182, 212, 0.14)",
                opacity: op,
                transform: `scale(${interpolate(enter, [0, 1], [0.97, 1], CLAMP)})`,
                pointerEvents: "none",
              }}
            >
              {box.label && (
                <div
                  style={{
                    position: "absolute",
                    left: labelPos === "right" ? box.w + 10 : 0,
                    top:
                      labelPos === "top"
                        ? -33
                        : labelPos === "bottom"
                          ? box.h + 8
                          : 0,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 7,
                    padding: "4px 11px",
                    borderRadius: 8,
                    backgroundColor: BRAND_TOUR.petrolDeep,
                    border: `1px solid ${color}`,
                    boxShadow: "0 6px 16px rgba(15, 23, 42, 0.18)",
                    whiteSpace: "nowrap",
                  }}
                >
                  {box.step !== undefined ? (
                    <span
                      style={{
                        width: 17,
                        height: 17,
                        borderRadius: "50%",
                        backgroundColor: color,
                        color: BRAND_TOUR.navyDark,
                        fontFamily: FONT_TOUR_UI,
                        fontSize: 10.5,
                        fontWeight: 800,
                        display: "inline-flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      {box.step}
                    </span>
                  ) : (
                    <span
                      style={{
                        width: 6,
                        height: 6,
                        borderRadius: "50%",
                        backgroundColor: color,
                      }}
                    />
                  )}
                  <span
                    style={{
                      fontFamily: FONT_TOUR_UI,
                      fontSize: 12,
                      fontWeight: 700,
                      color: BRAND_TOUR.white,
                      letterSpacing: 0.3,
                    }}
                  >
                    {box.label}
                  </span>
                </div>
              )}
            </div>
          );
        })}

        {children}
      </div>
    </div>
  );
};

export interface WorkflowStripItem {
  step?: string;
  label: string;
  at: number;
  activeUntil?: number;
}

/**
 * Clean bottom step indicator bar (top: 980..1026) placed below a 786px-tall viewport
 * so key workflow takeaways are clearly readable without covering the screenshot.
 */
export const TourBottomStrip: React.FC<{
  items: readonly WorkflowStripItem[];
}> = ({ items }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <div
      style={{
        position: "absolute",
        left: 64,
        right: 64,
        top: 980,
        height: 46,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 10,
        zIndex: 26,
      }}
    >
      {items.map((item, idx) => {
        const p = spring({
          frame: frame - item.at,
          fps,
          config: { damping: 22, stiffness: 185 },
        });
        const isReached = frame >= item.at;
        const isCurrent =
          isReached &&
          (item.activeUntil === undefined || frame <= item.activeUntil);

        return (
          <div
            key={idx}
            style={{
              flex: 1,
              height: 40,
              borderRadius: 10,
              backgroundColor: isCurrent
                ? BRAND_TOUR.white
                : BRAND_TOUR.bgSoft,
              border: `1.5px solid ${
                isCurrent
                  ? BRAND_TOUR.cyan
                  : isReached
                    ? BRAND_TOUR.petrolDeep
                    : BRAND_TOUR.borderLight
              }`,
              boxShadow: isCurrent
                ? "0 6px 16px rgba(6, 182, 212, 0.12)"
                : "none",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              padding: "0 12px",
              opacity: interpolate(p, [0, 0.4], [0.35, 1], CLAMP),
              transform: `translateY(${interpolate(p, [0, 1], [8, 0], CLAMP)}px)`,
            }}
          >
            {item.step ? (
              <span
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: "50%",
                  backgroundColor: isCurrent
                    ? BRAND_TOUR.cyan
                    : isReached
                      ? BRAND_TOUR.petrolDeep
                      : BRAND_TOUR.borderLight,
                  color: isReached ? BRAND_TOUR.white : BRAND_TOUR.textSecondary,
                  fontFamily: FONT_TOUR_UI,
                  fontSize: 11,
                  fontWeight: 800,
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                {item.step}
              </span>
            ) : (
              <span
                style={{
                  width: 7,
                  height: 7,
                  borderRadius: "50%",
                  backgroundColor: isCurrent
                    ? BRAND_TOUR.cyan
                    : isReached
                      ? BRAND_TOUR.petrolDeep
                      : BRAND_TOUR.borderLight,
                  flexShrink: 0,
                }}
              />
            )}
            <span
              style={{
                fontFamily: FONT_TOUR_UI,
                fontSize: 13,
                fontWeight: 700,
                color: BRAND_TOUR.textPrimary,
                whiteSpace: "nowrap",
              }}
            >
              {item.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

export type SmoothTourSlideProps = {
  direction: "left" | "right" | "up";
};

const SmoothTourSlideComponent: React.FC<
  TransitionPresentationComponentProps<SmoothTourSlideProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const ease = Easing.inOut(Easing.cubic)(presentationProgress);
  const { direction } = passedProps;

  if (presentationDirection === "exiting") {
    const shift = direction === "left" ? 18 : -18;
    const tx = direction === "up" ? 0 : shift * ease;
    const ty = direction === "up" ? -18 * ease : 0;
    const op = interpolate(ease, [0, 0.85, 1], [1, 0.4, 0], CLAMP);

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${tx}%, ${ty}%, 0) scale(${1 - ease * 0.025})`,
          opacity: op,
        }}
      >
        {children}
      </div>
    );
  }

  const enterStart = direction === "left" ? -100 : 100;
  const tx = direction === "up" ? 0 : enterStart * (1 - ease);
  const ty = direction === "up" ? 100 * (1 - ease) : 0;

  return (
    <div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${tx}%, ${ty}%, 0)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export function smoothTourSlide(
  props: SmoothTourSlideProps
): TransitionPresentation<SmoothTourSlideProps> {
  return {
    component: SmoothTourSlideComponent,
    props,
  };
}
