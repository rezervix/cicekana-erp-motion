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
  BRAND_CUSTOMERS,
  CUSTOMER_SCREENS,
  DISCLAIMER_CUSTOMERS,
  FONT_DISPLAY,
  FONT_UI,
  OFFICIAL_LOGO_CUSTOMERS,
  VIDEO_CUSTOMERS,
} from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Corporate Dark Navy / Petrol Blue atmospheric backdrop (#040B14 -> #0A1D2E)
 * with heavily blurred ambient ERP depth, subtle 72px architectural grid,
 * drifting cyan/turquoise glow orbs, and restrained floating micro-particles.
 */
export const CustomersBackdrop: React.FC<{
  accent?: string;
  showAmbientUi?: boolean;
}> = ({ accent = BRAND_CUSTOMERS.cyan, showAmbientUi = true }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 95) * 34;
  const driftY = Math.cos(frame / 115) * 22;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 96% 62% at 50% 24%, ${BRAND_CUSTOMERS.canvasElevated} 0%, #071320 48%, ${BRAND_CUSTOMERS.canvas} 100%)`,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle heavily blurred ambient ERP architecture layer (zero readable PII) */}
      {showAmbientUi && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.08,
            filter: "blur(9px)",
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 52%, rgba(0,0,0,0.9) 10%, transparent 82%)",
          }}
        >
          <Img
            src={staticFile(CUSTOMER_SCREENS.genel.src)}
            style={{
              position: "absolute",
              left: -520 + driftX,
              top: 230 + driftY,
              width: CUSTOMER_SCREENS.genel.width * 1.65,
              height: CUSTOMER_SCREENS.genel.height * 1.65,
              display: "block",
            }}
          />
        </div>
      )}

      {/* Subtle architectural 72px grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.025) 1px, transparent 1px),
                            linear-gradient(to bottom, rgba(255,255,255,0.025) 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(circle at 50% 44%, black 26%, transparent 86%)",
        }}
      />

      {/* Top accent cyan volumetric glow */}
      <div
        style={{
          position: "absolute",
          width: 860,
          height: 680,
          left: 110 + driftX * 0.8,
          top: -210 + driftY * 0.8,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}26 0%, transparent 68%)`,
          filter: "blur(68px)",
        }}
      />

      {/* Lower deep turquoise depth glow */}
      <div
        style={{
          position: "absolute",
          width: 880,
          height: 700,
          left: 100 - driftX * 0.7,
          bottom: -180 - driftY * 0.7,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(20, 184, 166, 0.13) 0%, transparent 70%)",
          filter: "blur(72px)",
        }}
      />

      {/* Restrained floating micro-particles for vertical motion parallax */}
      {[
        { x: 140, y: 310, speed: 0.55, size: 4 },
        { x: 920, y: 420, speed: 0.7, size: 3 },
        { x: 260, y: 1220, speed: 0.45, size: 4 },
        { x: 850, y: 1380, speed: 0.6, size: 5 },
        { x: 540, y: 1560, speed: 0.5, size: 3 },
      ].map((p, i) => {
        const yPos = p.y - ((frame * p.speed + i * 90) % 240);
        const op = 0.25 + 0.2 * Math.sin(frame / 18 + i);
        return (
          <div
            key={i}
            style={{
              position: "absolute",
              left: p.x + Math.sin(frame / 40 + i) * 14,
              top: yPos,
              width: p.size,
              height: p.size,
              borderRadius: "50%",
              background: BRAND_CUSTOMERS.cyanVivid,
              boxShadow: `0 0 10px ${BRAND_CUSTOMERS.cyan}`,
              opacity: op,
            }}
          />
        );
      })}
    </div>
  );
};

export const CustomersSceneHeader: React.FC<{
  badge: string;
  headline: string;
  highlightWords?: readonly string[];
  sub?: string;
  accent?: string;
  top?: number;
}> = ({
  badge,
  headline,
  highlightWords = [],
  sub,
  accent = BRAND_CUSTOMERS.cyan,
  top = VIDEO_CUSTOMERS.safeTop,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeP = spring({
    frame,
    fps,
    config: { damping: 22, stiffness: 215, mass: 0.7 },
  });

  const subP = spring({
    frame: frame - 14,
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
        left: VIDEO_CUSTOMERS.safeSide,
        right: VIDEO_CUSTOMERS.safeSide,
        display: "flex",
        flexDirection: "column",
        gap: 14,
        zIndex: 25,
        pointerEvents: "none",
      }}
    >
      {/* Eyebrow Badge with clipPath wipe reveal */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          alignSelf: "flex-start",
          gap: 10,
          padding: "8px 18px",
          borderRadius: 999,
          background: "rgba(10, 29, 46, 0.86)",
          border: `1px solid ${accent}55`,
          boxShadow: `0 0 20px ${BRAND_CUSTOMERS.glow}`,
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
            color: BRAND_CUSTOMERS.textSoft,
          }}
        >
          {badge}
        </span>
      </div>

      {/* Masked Kinetic Display Headline with controlled spring overshoot */}
      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        {lines.map((line, lineIdx) => {
          const words = line.split(" ");
          return (
            <div
              key={lineIdx}
              style={{
                display: "flex",
                flexWrap: "wrap",
                columnGap: 14,
                rowGap: 2,
                alignItems: "baseline",
              }}
            >
              {words.map((word, wIdx) => {
                const idx = wordCounter++;
                const s = spring({
                  frame: frame - (3 + idx * 3),
                  fps,
                  config: { damping: 17, stiffness: 210, mass: 0.72 },
                });
                const clean = word.replace(/[.,!?…:]/g, "");
                const isHighlight = highlightWords.some((hw) =>
                  clean.includes(hw.replace(/[.,!?…:]/g, ""))
                );
                const sweep = spring({
                  frame: frame - (9 + idx * 3),
                  fps,
                  config: { damping: 24, stiffness: 180 },
                });
                const ty = interpolate(s, [0, 1], [52, 0], CLAMP);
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
                        letterSpacing: -1.1,
                        color: isHighlight
                          ? BRAND_CUSTOMERS.cyanBright
                          : BRAND_CUSTOMERS.textPrimary,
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
                            background: `linear-gradient(90deg, ${BRAND_CUSTOMERS.cyan}, ${BRAND_CUSTOMERS.turquoiseEnd})`,
                            transformOrigin: "left center",
                            transform: `scaleX(${sweep})`,
                            opacity: 0.92,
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
            color: BRAND_CUSTOMERS.textSecondary,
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

export const BottomDetailBar: React.FC<{
  children: React.ReactNode;
  startFrame?: number;
  accent?: string;
  top?: number;
}> = ({
  children,
  startFrame = 12,
  accent = BRAND_CUSTOMERS.cyan,
  top = 1165,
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
        left: VIDEO_CUSTOMERS.safeSide,
        right: VIDEO_CUSTOMERS.safeSide,
        borderRadius: 20,
        padding: "20px 24px",
        background: "rgba(7, 22, 37, 0.92)",
        border: `1px solid ${accent}48`,
        boxShadow: `0 20px 52px rgba(0, 0, 0, 0.56), 0 0 28px ${BRAND_CUSTOMERS.glow}`,
        opacity: interpolate(p, [0, 0.35], [0, 1], CLAMP),
        transform: `translateY(${interpolate(p, [0, 1], [18, 0], CLAMP)}px)`,
        zIndex: 25,
      }}
    >
      {children}
    </div>
  );
};

/**
 * Official Çiçekana ERP logo rendered at exact 1228x442 aspect ratio
 * on its clean #FEFEFE studio plate (zero distortion or color changes).
 */
export const OfficialLogoPlateCustomers: React.FC<{
  width?: number;
  plateWidth?: number;
  plateHeight?: number;
  sheenStart?: number;
}> = ({
  width = 580,
  plateWidth = 740,
  plateHeight = 290,
  sheenStart = 20,
}) => {
  const frame = useCurrentFrame();
  const logoScale = width / OFFICIAL_LOGO_CUSTOMERS.crop.w;
  const logoH = Math.round(OFFICIAL_LOGO_CUSTOMERS.crop.h * logoScale);
  const sheen = interpolate(
    frame,
    [sheenStart, sheenStart + 56],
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
        background: BRAND_CUSTOMERS.studioWhite,
        boxShadow: `
          0 32px 84px rgba(0, 0, 0, 0.72),
          0 0 0 2px rgba(203, 228, 255, 0.45),
          0 0 48px ${BRAND_CUSTOMERS.glow}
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
          src={staticFile(OFFICIAL_LOGO_CUSTOMERS.src)}
          style={{
            position: "absolute",
            left: -OFFICIAL_LOGO_CUSTOMERS.crop.x * logoScale,
            top: -OFFICIAL_LOGO_CUSTOMERS.crop.y * logoScale,
            width: OFFICIAL_LOGO_CUSTOMERS.width * logoScale,
            height: OFFICIAL_LOGO_CUSTOMERS.height * logoScale,
            display: "block",
          }}
        />
      </div>
    </div>
  );
};

export const CustomersComplianceNote: React.FC = () => (
  <div
    style={{
      position: "absolute",
      bottom: 42,
      left: 48,
      right: 48,
      textAlign: "center",
      fontFamily: FONT_UI,
      fontSize: 16,
      fontWeight: 500,
      color: "rgba(248, 250, 252, 0.44)",
      zIndex: 40,
      pointerEvents: "none",
    }}
  >
    {DISCLAIMER_CUSTOMERS}
  </div>
);

export type SmoothCustomersSlideProps = {
  direction: "left" | "right" | "up";
};

const SmoothCustomersSlideComponent: React.FC<
  TransitionPresentationComponentProps<SmoothCustomersSlideProps>
> = ({ children, presentationDirection, presentationProgress, passedProps }) => {
  const ease = Easing.inOut(Easing.cubic)(presentationProgress);
  const { direction } = passedProps;

  if (presentationDirection === "exiting") {
    const exitShift = direction === "left" ? 26 : -26;
    const tx = direction === "up" ? 0 : exitShift * ease;
    const ty = direction === "up" ? -26 * ease : 0;
    const op = interpolate(ease, [0, 0.85, 1], [1, 0.35, 0], CLAMP);

    return (
      <div
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate3d(${tx}%, ${ty}%, 0) scale(${1 - ease * 0.04})`,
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
      {/* Subtle architectural cyan wipe beam along incoming transition edge */}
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

export function smoothCustomersSlide(
  props: SmoothCustomersSlideProps
): TransitionPresentation<SmoothCustomersSlideProps> {
  return {
    component: SmoothCustomersSlideComponent,
    props,
  };
}

