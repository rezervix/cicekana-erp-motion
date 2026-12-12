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
  BRAND_HOTEL,
  DISCLAIMER_HOTEL,
  FONT_HOTEL_DISPLAY,
  FONT_HOTEL_UI,
  HOTEL_SCREENS,
  OFFICIAL_LOGO_HOTEL,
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
export const OfficialHotelLogo: React.FC<{
  width?: number;
}> = ({ width = 180 }) => {
  const scale = width / OFFICIAL_LOGO_HOTEL.crop.w;
  const height = Math.round(OFFICIAL_LOGO_HOTEL.crop.h * scale);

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
        src={staticFile(OFFICIAL_LOGO_HOTEL.src)}
        style={{
          position: "absolute",
          left: -OFFICIAL_LOGO_HOTEL.crop.x * scale,
          top: -OFFICIAL_LOGO_HOTEL.crop.y * scale,
          width: OFFICIAL_LOGO_HOTEL.width * scale,
          height: OFFICIAL_LOGO_HOTEL.height * scale,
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
export const HotelWhiteBackdrop: React.FC<{
  sceneNumber?: number;
  totalScenes?: number;
  moduleTag?: string;
  hideChrome?: boolean;
}> = ({
  sceneNumber = 1,
  totalScenes = 11,
  moduleTag = "OTEL İŞLETMELERİNE ÖZEL KURUMSAL ERP",
  hideChrome = false,
}) => {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: BRAND_HOTEL.white,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle architectural background wash on pure white (static, GPU-cached) */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(180deg, ${BRAND_HOTEL.bgSoft} 0%, ${BRAND_HOTEL.white} 38%, ${BRAND_HOTEL.white} 100%)`,
        }}
      />

      {/* Minimal fine architectural grid lines (no expensive maskImage composite) */}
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
          background: `linear-gradient(90deg, ${BRAND_HOTEL.petrolDeep} 0%, ${BRAND_HOTEL.cyan} 50%, ${BRAND_HOTEL.cyanSecondary} 100%)`,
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
              borderBottom: `1px solid ${BRAND_HOTEL.borderLight}`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <OfficialHotelLogo width={132} />
              <div
                style={{
                  width: 1,
                  height: 22,
                  backgroundColor: BRAND_HOTEL.borderLight,
                }}
              />
              <span
                style={{
                  fontFamily: FONT_HOTEL_UI,
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: 1.6,
                  color: BRAND_HOTEL.textSecondary,
                }}
              >
                {moduleTag}
              </span>
            </div>

            {/* Scene Progress Dots */}
            <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                {Array.from({ length: totalScenes }).map((_, idx) => {
                  const isCurrent = idx + 1 === sceneNumber;
                  const isPast = idx + 1 < sceneNumber;
                  return (
                    <div
                      key={idx}
                      style={{
                        width: isCurrent ? 26 : 8,
                        height: 6,
                        borderRadius: 999,
                        backgroundColor: isCurrent
                          ? BRAND_HOTEL.cyan
                          : isPast
                            ? BRAND_HOTEL.petrolDeep
                            : BRAND_HOTEL.borderLight,
                      }}
                    />
                  );
                })}
              </div>
              <span
                style={{
                  fontFamily: FONT_HOTEL_UI,
                  fontSize: 13,
                  fontWeight: 700,
                  color: BRAND_HOTEL.textSecondary,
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
              fontFamily: FONT_HOTEL_UI,
              fontSize: 12.5,
              fontWeight: 500,
              color: BRAND_HOTEL.textSecondary,
            }}
          >
            <span>{DISCLAIMER_HOTEL}</span>
            <span style={{ color: BRAND_HOTEL.petrolDeep, fontWeight: 600 }}>
              Çiçekana ERP · Turizm & Ağırlama Çözümleri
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
export const HotelTopHeader: React.FC<{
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
        gap: 28,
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
              backgroundColor: BRAND_HOTEL.bgSoft,
              border: `1px solid ${BRAND_HOTEL.cyanBorder}`,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                backgroundColor: BRAND_HOTEL.cyan,
              }}
            />
            <span
              style={{
                fontFamily: FONT_HOTEL_UI,
                fontSize: 12.5,
                fontWeight: 800,
                letterSpacing: 1.4,
                color: BRAND_HOTEL.petrolDeep,
              }}
            >
              {kicker}
            </span>
          </div>
          {subtitle && (
            <span
              style={{
                fontFamily: FONT_HOTEL_UI,
                fontSize: 15,
                fontWeight: 500,
                color: BRAND_HOTEL.textSecondary,
              }}
            >
              {subtitle}
            </span>
          )}
        </div>

        <div
          style={{
            fontFamily: FONT_HOTEL_DISPLAY,
            fontSize: 33,
            fontWeight: 800,
            letterSpacing: -0.8,
            lineHeight: 1.15,
            color: BRAND_HOTEL.textPrimary,
          }}
        >
          {headline}
        </div>
      </div>

      {/* Right: Message Pills */}
      {pills.length > 0 && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexWrap: "wrap",
            justifyContent: "flex-end",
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
                  padding: "9px 16px",
                  borderRadius: 12,
                  backgroundColor: isActive
                    ? BRAND_HOTEL.petrolDeep
                    : BRAND_HOTEL.bgSoft,
                  border: `1.5px solid ${
                    isActive ? BRAND_HOTEL.cyan : BRAND_HOTEL.borderLight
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
                      ? BRAND_HOTEL.cyan
                      : BRAND_HOTEL.textSecondary,
                  }}
                />
                <span
                  style={{
                    fontFamily: FONT_HOTEL_UI,
                    fontSize: 14.5,
                    fontWeight: 700,
                    color: isActive ? BRAND_HOTEL.white : BRAND_HOTEL.textPrimary,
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
  scale: number; // Zoom multiplier (1.0 = full screen width fit)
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
  label?: string;
  labelPosition?: "top" | "bottom" | "right";
  from?: number;
  to?: number;
  color?: string;
}

/**
 * Renders a 1366x768 ERP screenshot inside a clean, device-free architectural viewport
 * on the white background, preserving exact aspect ratio, applying built-in flaw cleanup
 * (NaN row on 254, empty room rows on 255/260, 50 vs 52 rooms on 250, KVKK mask on 265,
 * SaaS category label on 266), and locking cyan highlight frames to exact UI coordinates.
 */
export const HotelScreenViewport: React.FC<{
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

  // Uniform base scale so 1366x768 fills the stage width while preserving 1:1 aspect ratio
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

  const is250 = src === HOTEL_SCREENS.pmsOverview;
  const is254 = src === HOTEL_SCREENS.pmsFolio;
  const is255 = src === HOTEL_SCREENS.pmsHousekeeping;
  const is259 = src === HOTEL_SCREENS.pmsReports;
  const is260 = src === HOTEL_SCREENS.hkMobile;
  const is265 = src === HOTEL_SCREENS.erpCustomers;
  const is266 = src === HOTEL_SCREENS.erpFinance;

  return (
    <div
      style={{
        position: "absolute",
        left: stageRect.left,
        top: stageRect.top,
        width: stageRect.width,
        height: stageRect.height,
        borderRadius: 18,
        backgroundColor: BRAND_HOTEL.white,
        border: `1.5px solid ${BRAND_HOTEL.borderLight}`,
        boxShadow: BRAND_HOTEL.shadowElevated,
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
        {/* Base Screenshot Image (aspect ratio strictly preserved 1366x768) */}
        <Img
          src={staticFile(src)}
          style={{
            width: SCREEN_NATIVE.width,
            height: SCREEN_NATIVE.height,
            display: "block",
          }}
        />

        {/* Built-in Flaw Prevention 1: 250.png (50 Oda vs 52 Aktif Oda consistency patch) */}
        {is250 && (
          <div
            style={{
              position: "absolute",
              left: 312,
              top: 100,
              width: 242,
              height: 28,
              backgroundColor: "#FFFFFF",
            }}
          />
        )}

        {/* Built-in Flaw Prevention 2: 254.png bottom NaN ₺ row shield */}
        {is254 && (
          <div
            style={{
              position: "absolute",
              left: 72,
              top: 724,
              width: 1294,
              height: 44,
              backgroundColor: "#FFFFFF",
            }}
          />
        )}

        {/* Built-in Flaw Prevention 3: 255.png splice out empty room rows & DAILY_CLEANING */}
        {is255 && (
          <>
            {/* Splice clean rows Oda 105, 106, 107 (y=574..762) right below table header at y=462 */}
            <div
              style={{
                position: "absolute",
                left: 80,
                top: 462,
                width: 1255,
                height: 188,
                overflow: "hidden",
                backgroundColor: "#FFFFFF",
              }}
            >
              <Img
                src={staticFile(HOTEL_SCREENS.pmsHousekeeping)}
                style={{
                  position: "absolute",
                  left: -80,
                  top: -574,
                  width: SCREEN_NATIVE.width,
                  height: SCREEN_NATIVE.height,
                  display: "block",
                }}
              />
              {/* Mask floating AI button inside spliced snippet */}
              <div
                style={{
                  position: "absolute",
                  right: 0,
                  bottom: 0,
                  width: 235,
                  height: 54,
                  backgroundColor: "#FFFFFF",
                }}
              />
            </div>
            {/* Clean lower table padding below spliced rows */}
            <div
              style={{
                position: "absolute",
                left: 80,
                top: 650,
                width: 1255,
                height: 118,
                backgroundColor: "#F8FAFC",
                borderTop: "1px solid #E2E8F0",
              }}
            />
          </>
        )}

        {/* Built-in Flaw Prevention 4: 260.png splice out empty Oda . Kat & DAILY_CLEANING cards */}
        {is260 && (
          <>
            {/* Clean background below the 3 status counters (y=268..768) */}
            <div
              style={{
                position: "absolute",
                left: 310,
                top: 268,
                width: 810,
                height: 500,
                backgroundColor: "#F8FAFC",
              }}
            />
            {/* Place Oda 105 card from 260.png (y=654..766) right at y=276 */}
            <div
              style={{
                position: "absolute",
                left: 320,
                top: 276,
                width: 785,
                height: 112,
                overflow: "hidden",
                borderRadius: 16,
              }}
            >
              <Img
                src={staticFile(HOTEL_SCREENS.hkMobile)}
                style={{
                  position: "absolute",
                  left: -320,
                  top: -654,
                  width: SCREEN_NATIVE.width,
                  height: SCREEN_NATIVE.height,
                  display: "block",
                }}
              />
            </div>
            {/* Place Oda 105-107 live task table rows from 255.png below at y=402 */}
            <div
              style={{
                position: "absolute",
                left: 328,
                top: 402,
                width: 770,
                height: 236,
                borderRadius: 16,
                backgroundColor: "#FFFFFF",
                border: "1px solid #E2E8F0",
                overflow: "hidden",
                boxShadow: "0 6px 20px rgba(15, 23, 42, 0.04)",
              }}
            >
              {/* Table header */}
              <div
                style={{
                  position: "relative",
                  width: 770,
                  height: 44,
                  overflow: "hidden",
                }}
              >
                <Img
                  src={staticFile(HOTEL_SCREENS.pmsHousekeeping)}
                  style={{
                    position: "absolute",
                    left: -88,
                    top: -418,
                    width: SCREEN_NATIVE.width,
                    height: SCREEN_NATIVE.height,
                    display: "block",
                  }}
                />
              </div>
              {/* Clean Oda 105, 106, 107 rows */}
              <div
                style={{
                  position: "relative",
                  width: 770,
                  height: 188,
                  overflow: "hidden",
                }}
              >
                <Img
                  src={staticFile(HOTEL_SCREENS.pmsHousekeeping)}
                  style={{
                    position: "absolute",
                    left: -88,
                    top: -574,
                    width: SCREEN_NATIVE.width,
                    height: SCREEN_NATIVE.height,
                    display: "block",
                  }}
                />
              </div>
            </div>
          </>
        )}

        {/* Built-in Flaw Prevention 5: 259.png soft de-emphasis on %2.3 demo occupancy card */}
        {is259 && (
          <div
            style={{
              position: "absolute",
              left: 118,
              top: 262,
              width: 396,
              height: 168,
              borderRadius: 16,
              backgroundColor: "rgba(248, 250, 252, 0.86)",
            }}
          />
        )}

        {/* Built-in Flaw Prevention 6: 265.png KVKK personal contact info mask */}
        {is265 && (
          <>
            {/* Top email mask (next to Koç Holding A.Ş.) */}
            <div
              style={{
                position: "absolute",
                left: 724,
                top: 340,
                width: 198,
                height: 26,
                borderRadius: 6,
                backgroundColor: "#E2E8F0",
              }}
            />
            {/* Phone number mask (under TELEFON) */}
            <div
              style={{
                position: "absolute",
                left: 504,
                top: 572,
                width: 150,
                height: 28,
                borderRadius: 6,
                backgroundColor: "#E2E8F0",
              }}
            />
            {/* Lower email mask (under E-POSTA) */}
            <div
              style={{
                position: "absolute",
                left: 752,
                top: 572,
                width: 218,
                height: 28,
                borderRadius: 6,
                backgroundColor: "#E2E8F0",
              }}
            />
            {/* Street address mask (under ADRES) */}
            <div
              style={{
                position: "absolute",
                left: 502,
                top: 628,
                width: 462,
                height: 36,
                borderRadius: 6,
                backgroundColor: "#E2E8F0",
              }}
            />
          </>
        )}

        {/* Built-in Flaw Prevention 7: 266.png SaaS expense category label shield */}
        {is266 && (
          <>
            <div
              style={{
                position: "absolute",
                left: 1110,
                top: 298,
                width: 246,
                height: 120,
                borderRadius: 12,
                backgroundColor: "#FFFFFF",
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 850,
                top: 650,
                width: 460,
                height: 54,
                backgroundColor: "#FFFFFF",
              }}
            />
          </>
        )}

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

        {/* Animated Cyan Focus Highlights in Native 1366x768 Space */}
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
          const color = box.color ?? BRAND_HOTEL.cyan;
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
                        ? -32
                        : labelPos === "bottom"
                          ? box.h + 8
                          : 0,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 6,
                    padding: "4px 11px",
                    borderRadius: 8,
                    backgroundColor: BRAND_HOTEL.petrolDeep,
                    border: `1px solid ${color}`,
                    boxShadow: "0 6px 16px rgba(15, 23, 42, 0.18)",
                    whiteSpace: "nowrap",
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      backgroundColor: color,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONT_HOTEL_UI,
                      fontSize: 12,
                      fontWeight: 700,
                      color: BRAND_HOTEL.white,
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

export type SmoothHotelSlideProps = {
  direction: "left" | "right" | "up";
};

const SmoothHotelSlideComponent: React.FC<
  TransitionPresentationComponentProps<SmoothHotelSlideProps>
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

export function smoothHotelSlide(
  props: SmoothHotelSlideProps
): TransitionPresentation<SmoothHotelSlideProps> {
  return {
    component: SmoothHotelSlideComponent,
    props,
  };
}
