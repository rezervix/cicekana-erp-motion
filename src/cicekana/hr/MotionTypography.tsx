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
  BRAND_HR,
  DISCLAIMER_HR,
  FONT_DISPLAY,
  FONT_UI,
  OFFICIAL_LOGO_HR,
  VIDEO_HR,
} from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Corporate Dark Navy / Petrol Blue atmospheric backdrop (#040B14 -> #0A1D2E)
 * with subtle 72px architectural grid and restrained cyan glow.
 */
export const HrBackdrop: React.FC<{
  accent?: string;
}> = ({ accent = BRAND_HR.cyan }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 95) * 28;
  const driftY = Math.cos(frame / 115) * 18;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 96% 62% at 50% 24%, ${BRAND_HR.canvasElevated} 0%, #071320 48%, ${BRAND_HR.canvas} 100%)`,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle architectural 72px grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.024) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.024) 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(circle at 50% 44%, black 26%, transparent 86%)",
        }}
      />

      {/* Top cyan volumetric glow */}
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 640,
          left: 130 + driftX * 0.7,
          top: -210 + driftY * 0.7,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}24 0%, transparent 68%)`,
          filter: "blur(68px)",
        }}
      />

      {/* Lower petrol/turquoise depth glow */}
      <div
        style={{
          position: "absolute",
          width: 820,
          height: 640,
          left: 130 - driftX * 0.6,
          bottom: -200 - driftY * 0.6,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(0, 194, 209, 0.12) 0%, transparent 70%)",
          filter: "blur(72px)",
        }}
      />
    </div>
  );
};

export const HrSceneHeader: React.FC<{
  badge: string;
  headline: string;
  highlightWords?: readonly string[];
  sub?: string;
  accent?: string;
  top?: number;
  centered?: boolean;
}> = ({
  badge,
  headline,
  highlightWords = [],
  sub,
  accent = BRAND_HR.cyan,
  top = VIDEO_HR.safeTop,
  centered = false,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeP = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 215, mass: 0.7 },
  });

  const subP = spring({
    frame: frame - 12,
    fps,
    config: { damping: 24, stiffness: 170 },
  });

  const lines = headline.split("\n");
  let wordCounter = 0;

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: VIDEO_HR.safeSide,
        right: VIDEO_HR.safeSide,
        display: "flex",
        flexDirection: "column",
        alignItems: centered ? "center" : "flex-start",
        gap: 14,
        zIndex: 25,
        pointerEvents: "none",
      }}
    >
      {/* Eyebrow Badge */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 18px",
          borderRadius: 999,
          background: "rgba(10, 29, 46, 0.88)",
          border: `1px solid ${accent}55`,
          boxShadow: `0 0 20px ${BRAND_HR.glow}`,
          clipPath: `inset(0 ${interpolate(
            badgeP,
            [0, 1],
            [100, 0],
            CLAMP
          )}% 0 0 round 999px)`,
          opacity: interpolate(badgeP, [0, 0.35], [0, 1], CLAMP),
        }}
      >
        <span
          style={{
            width: 8,
            height: 8,
            borderRadius: "50%",
            background: accent,
            boxShadow: `0 0 10px ${accent}`,
          }}
        />
        <span
          style={{
            fontFamily: FONT_UI,
            fontSize: 17,
            fontWeight: 700,
            letterSpacing: 1.4,
            color: BRAND_HR.textSoft,
          }}
        >
          {badge}
        </span>
      </div>

      {/* Masked Kinetic Display Headline */}
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: centered ? "center" : "flex-start",
          gap: 4,
        }}
      >
        {lines.map((line, lineIdx) => {
          const words = line.split(" ");
          return (
            <div
              key={lineIdx}
              style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: centered ? "center" : "flex-start",
                columnGap: 14,
                rowGap: 2,
                alignItems: "baseline",
              }}
            >
              {words.map((word, wIdx) => {
                const idx = wordCounter++;
                const s = spring({
                  frame: frame - (2 + idx * 3),
                  fps,
                  config: { damping: 17, stiffness: 215, mass: 0.72 },
                });
                const clean = word.replace(/[.,!?…:]/g, "");
                const isHighlight = highlightWords.some((hw) =>
                  clean.includes(hw.replace(/[.,!?…:]/g, ""))
                );
                const sweep = spring({
                  frame: frame - (8 + idx * 3),
                  fps,
                  config: { damping: 24, stiffness: 180 },
                });
                const ty = interpolate(s, [0, 1], [50, 0], CLAMP);
                const sc = interpolate(s, [0, 1], [0.92, 1]);
                const op = interpolate(s, [0, 0.35], [0, 1], CLAMP);

                return (
                  <span
                    key={`${lineIdx}-${wIdx}`}
                    style={{
                      position: "relative",
                      display: "inline-block",
                      overflow: "hidden",
                      paddingBottom: 10,
                      marginBottom: -10,
                    }}
                  >
                    <span
                      style={{
                        position: "relative",
                        display: "inline-block",
                        fontFamily: FONT_DISPLAY,
                        fontSize: 52,
                        fontWeight: 800,
                        lineHeight: 1.14,
                        letterSpacing: -1.0,
                        color: isHighlight
                          ? BRAND_HR.cyanBright
                          : BRAND_HR.textPrimary,
                        transform: `translateY(${ty}px) scale(${sc})`,
                        opacity: op,
                      }}
                    >
                      {word}
                      {isHighlight && (
                        <span
                          style={{
                            position: "absolute",
                            left: 0,
                            right: 0,
                            bottom: -5,
                            height: 4,
                            borderRadius: 3,
                            background: `linear-gradient(90deg, ${BRAND_HR.gradientStart}, ${BRAND_HR.gradientEnd})`,
                            transformOrigin: "left center",
                            transform: `scaleX(${sweep})`,
                            opacity: 0.94,
                          }}
                        />
                      )}
                    </span>
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>

      {sub && (
        <div
          style={{
            fontFamily: FONT_UI,
            fontSize: 23,
            fontWeight: 500,
            lineHeight: 1.35,
            color: BRAND_HR.textSecondary,
            textAlign: centered ? "center" : "left",
            opacity: interpolate(subP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(
              subP,
              [0, 1],
              [14, 0],
              CLAMP
            )}px)`,
          }}
        >
          {sub}
        </div>
      )}
    </div>
  );
};

/**
 * Reels-safe contextual detail card positioned below the main ERP stage.
 * Keeps generous right margin (88px) and upper clearance so Instagram/Facebook
 * Reels action buttons and bottom caption bar never obstruct key data.
 */
export const ReelsSafeDetailBar: React.FC<{
  children: React.ReactNode;
  startFrame?: number;
  accent?: string;
  top?: number;
}> = ({
  children,
  startFrame = 10,
  accent = BRAND_HR.cyan,
  top = 1068,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const p = spring({
    frame: frame - startFrame,
    fps,
    config: { damping: 22, stiffness: 175, mass: 0.8 },
  });

  return (
    <div
      style={{
        position: "absolute",
        top,
        left: VIDEO_HR.safeSide,
        right: VIDEO_HR.safeRightLower,
        borderRadius: 20,
        padding: "20px 22px",
        background: "rgba(7, 22, 37, 0.92)",
        border: `1px solid ${accent}48`,
        boxShadow: `0 20px 52px rgba(0, 0, 0, 0.56), 0 0 28px ${BRAND_HR.glow}`,
        opacity: interpolate(p, [0, 0.35], [0, 1], CLAMP),
        transform: `translateY(${interpolate(p, [0, 1], [16, 0], CLAMP)}px)`,
        zIndex: 25,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Official Çiçekana ERP logo rendered at exact 1228x442 aspect ratio
 * on a crisp #FEFEFE card with subtle cyan border & sheen (zero color/ratio changes).
 */
export const OfficialLogoPlateHr: React.FC<{
  width?: number;
  plateWidth?: number;
  plateHeight?: number;
  sheenStart?: number;
}> = ({
  width = 580,
  plateWidth = 740,
  plateHeight = 280,
  sheenStart = 18,
}) => {
  const frame = useCurrentFrame();
  const logoScale = width / OFFICIAL_LOGO_HR.crop.w;
  const logoH = Math.round(OFFICIAL_LOGO_HR.crop.h * logoScale);
  const sheen = interpolate(
    frame,
    [sheenStart, sheenStart + 52],
    [-140, 140],
    CLAMP
  );

  return (
    <div
      style={{
        position: "relative",
        width: plateWidth,
        height: plateHeight,
        borderRadius: 34,
        background: BRAND_HR.studioWhite,
        boxShadow: `
          0 32px 84px rgba(0, 0, 0, 0.72),
          0 0 0 2px rgba(6, 182, 212, 0.42),
          0 0 48px ${BRAND_HR.glow}
        `,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(112deg, transparent ${
            sheen - 22
          }%, rgba(255,255,255,0.6) ${sheen}%, transparent ${sheen + 22}%)`,
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "relative",
          width,
          height: logoH,
          overflow: "hidden",
        }}
      >
        <Img
          src={staticFile(OFFICIAL_LOGO_HR.src)}
          style={{
            position: "absolute",
            left: -OFFICIAL_LOGO_HR.crop.x * logoScale,
            top: -OFFICIAL_LOGO_HR.crop.y * logoScale,
            width: OFFICIAL_LOGO_HR.width * logoScale,
            height: OFFICIAL_LOGO_HR.height * logoScale,
            display: "block",
          }}
        />
      </div>
    </div>
  );
};

/**
 * Unobtrusive demo & privacy compliance notice kept cleanly inside the
 * Reels safe zone (never covering UI or critical copy).
 */
export const HrComplianceNote: React.FC = () => (
  <div
    style={{
      position: "absolute",
      bottom: 54,
      left: 48,
      right: 92,
      textAlign: "left",
      fontFamily: FONT_UI,
      fontSize: 15,
      fontWeight: 500,
      color: "rgba(248, 250, 252, 0.44)",
      zIndex: 40,
      pointerEvents: "none",
    }}
  >
    {DISCLAIMER_HR}
  </div>
);

export type SmoothHrSlideProps = {
  direction: "left" | "right" | "up";
};

const SmoothHrSlideComponent: React.FC<
  TransitionPresentationComponentProps<SmoothHrSlideProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const ease = Easing.inOut(Easing.cubic)(presentationProgress);
  const { direction } = passedProps;

  if (presentationDirection === "exiting") {
    const exitShift = direction === "left" ? 24 : -24;
    const tx = direction === "up" ? 0 : exitShift * ease;
    const ty = direction === "up" ? -24 * ease : 0;
    const op = interpolate(ease, [0, 0.85, 1], [1, 0.35, 0], CLAMP);

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${tx}%, ${ty}%, 0) scale(${1 - ease * 0.035})`,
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
      {ease > 0.03 && ease < 0.97 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              direction === "up"
                ? `linear-gradient(to bottom, rgba(6,182,212,0.18) 0%, transparent 6%)`
                : `linear-gradient(to right, rgba(6,182,212,0.18) 0%, transparent 5%)`,
            transform: `translate3d(${tx}%, ${ty}%, 0)`,
            pointerEvents: "none",
          }}
        />
      )}
    </div>
  );
};

export function smoothHrSlide(
  props: SmoothHrSlideProps
): TransitionPresentation<SmoothHrSlideProps> {
  return {
    component: SmoothHrSlideComponent,
    props,
  };
}

