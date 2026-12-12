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
  BRAND_FINANCE,
  DISCLAIMER_FINANCE,
  FINANS_SCREEN,
  FONT_DISPLAY,
  FONT_UI,
  OFFICIAL_LOGO_FINANCE,
  VIDEO_FINANCE,
} from "./theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/**
 * Corporate dark navy & petrol blue backdrop layered subtly with
 * a low-opacity enlarged view of the real Finans.png interface so the
 * product's own architecture establishes depth without distracting from foreground reading.
 */
export const FinanceBackdrop: React.FC<{
  accent?: string;
  showAmbientUi?: boolean;
}> = ({ accent = BRAND_FINANCE.turquoise, showAmbientUi = true }) => {
  const frame = useCurrentFrame();
  const driftX = Math.sin(frame / 90) * 36;
  const driftY = Math.cos(frame / 110) * 24;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        background: `radial-gradient(ellipse 96% 62% at 50% 24%, ${BRAND_FINANCE.canvasElevated} 0%, ${BRAND_FINANCE.canvasMid} 48%, ${BRAND_FINANCE.canvas} 100%)`,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {/* Subtle layered real Finans.png depth backdrop (darkened, zero distraction) */}
      {showAmbientUi && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.1,
            maskImage:
              "radial-gradient(ellipse 85% 70% at 50% 52%, rgba(0,0,0,0.9) 10%, transparent 82%)",
          }}
        >
          <Img
            src={staticFile(FINANS_SCREEN.src)}
            style={{
              position: "absolute",
              left: -580 + driftX,
              top: 220 + driftY,
              width: FINANS_SCREEN.width * 1.68,
              height: FINANS_SCREEN.height * 1.68,
              display: "block",
            }}
          />
        </div>
      )}

      {/* Subtle architectural grid */}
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

      {/* Top accent ambient glow */}
      <div
        style={{
          position: "absolute",
          width: 860,
          height: 680,
          left: 110 + driftX * 0.8,
          top: -210 + driftY * 0.8,
          borderRadius: "50%",
          background: `radial-gradient(circle, ${accent}22 0%, transparent 68%)`,
          filter: "blur(68px)",
        }}
      />

      {/* Lower deep petrol-turquoise depth glow */}
      <div
        style={{
          position: "absolute",
          width: 880,
          height: 700,
          left: 100 - driftX * 0.7,
          bottom: -180 - driftY * 0.7,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(6, 182, 212, 0.14) 0%, transparent 70%)",
          filter: "blur(72px)",
        }}
      />
    </div>
  );
};

export const FinanceSceneHeader: React.FC<{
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
  accent = BRAND_FINANCE.turquoise,
  top = VIDEO_FINANCE.safeTop,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeP = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 210, mass: 0.7 },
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
        left: VIDEO_FINANCE.safeSide,
        right: VIDEO_FINANCE.safeSide,
        display: "flex",
        flexDirection: "column",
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
          alignSelf: "flex-start",
          gap: 10,
          padding: "8px 18px",
          borderRadius: 999,
          background: "rgba(10, 29, 46, 0.84)",
          border: `1px solid ${accent}55`,
          clipPath: `inset(0 ${interpolate(badgeP, [0, 1], [100, 0], CLAMP)}% 0 0 round 999px)`,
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
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: 1.4,
            color: BRAND_FINANCE.textSecondary,
          }}
        >
          {badge}
        </span>
      </div>

      {/* Masked Kinetic Display Headline */}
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
                  config: { damping: 22, stiffness: 195, mass: 0.75 },
                });
                const clean = word.replace(/[.,!?…:]/g, "");
                const isHighlight = highlightWords.some((hw) =>
                  clean.includes(hw)
                );
                const sweep = spring({
                  frame: frame - (8 + idx * 3),
                  fps,
                  config: { damping: 24, stiffness: 180 },
                });
                const ty = interpolate(s, [0, 1], [48, 0], CLAMP);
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
                        fontSize: 54,
                        fontWeight: 800,
                        lineHeight: 1.14,
                        letterSpacing: -1.1,
                        color: isHighlight
                          ? BRAND_FINANCE.turquoiseBright
                          : BRAND_FINANCE.textPrimary,
                        transform: `translateY(${ty}px)`,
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
                            background: accent,
                            transformOrigin: "left center",
                            transform: `scaleX(${sweep})`,
                            opacity: 0.9,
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
            fontSize: 24,
            fontWeight: 500,
            lineHeight: 1.35,
            color: BRAND_FINANCE.textMuted,
            opacity: interpolate(subP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(subP, [0, 1], [14, 0], CLAMP)}px)`,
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
  accent = BRAND_FINANCE.turquoise,
  top = 1295,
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
        left: VIDEO_FINANCE.safeSide,
        right: VIDEO_FINANCE.safeSide,
        borderRadius: 20,
        padding: "20px 24px",
        background: "rgba(8, 23, 38, 0.92)",
        border: `1px solid ${accent}44`,
        boxShadow: "0 20px 52px rgba(0, 0, 0, 0.52)",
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
 * on its clean #FEFEFE studio plaque (zero stretch or color alteration).
 */
export const OfficialLogoPlateFinance: React.FC<{
  width?: number;
  plateWidth?: number;
  plateHeight?: number;
}> = ({ width = 580, plateWidth = 740, plateHeight = 290 }) => {
  const frame = useCurrentFrame();
  const logoScale = width / OFFICIAL_LOGO_FINANCE.crop.w;
  const logoH = Math.round(OFFICIAL_LOGO_FINANCE.crop.h * logoScale);
  const sheen = interpolate(frame, [16, 72], [-140, 140], CLAMP);

  return (
    <div
      style={{
        position: "relative",
        width: plateWidth,
        height: plateHeight,
        borderRadius: 34,
        background: BRAND_FINANCE.studioWhite,
        boxShadow: `
          0 32px 84px rgba(0, 0, 0, 0.72),
          0 0 0 2px rgba(203, 228, 255, 0.45),
          0 0 46px rgba(6, 182, 212, 0.25)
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
          background: `linear-gradient(112deg, transparent ${sheen - 22}%, rgba(255,255,255,0.6) ${sheen}%, transparent ${sheen + 22}%)`,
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
          src={staticFile(OFFICIAL_LOGO_FINANCE.src)}
          style={{
            position: "absolute",
            left: -OFFICIAL_LOGO_FINANCE.crop.x * logoScale,
            top: -OFFICIAL_LOGO_FINANCE.crop.y * logoScale,
            width: OFFICIAL_LOGO_FINANCE.width * logoScale,
            height: OFFICIAL_LOGO_FINANCE.height * logoScale,
            display: "block",
          }}
        />
      </div>
    </div>
  );
};

export const FinanceComplianceNote: React.FC = () => (
  <div
    style={{
      position: "absolute",
      bottom: 48,
      left: 52,
      right: 52,
      textAlign: "center",
      fontFamily: FONT_UI,
      fontSize: 17,
      fontWeight: 500,
      color: "rgba(248, 250, 252, 0.46)",
      zIndex: 40,
      pointerEvents: "none",
    }}
  >
    {DISCLAIMER_FINANCE}
  </div>
);

export type SmoothFinanceSlideProps = {
  direction: "left" | "right" | "up";
};

const SmoothFinanceSlideComponent: React.FC<
  TransitionPresentationComponentProps<SmoothFinanceSlideProps>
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
    </div>
  );
};

export function smoothFinanceSlide(
  props: SmoothFinanceSlideProps
): TransitionPresentation<SmoothFinanceSlideProps> {
  return {
    component: SmoothFinanceSlideComponent,
    props,
  };
}

