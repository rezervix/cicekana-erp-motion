import React from "react";
import { CheckCircle2 } from "lucide-react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import {
  AnimatedCursor,
  BackdropVariant,
  BorderBeam,
  BrowserMockup,
  StudioBackdrop,
} from "../components/ui";
import { BrowserShowcaseSceneSchema, BrowserStepSchema } from "../schema/videoSchema";
import { FONT_DISPLAY, FONT_UI, getTextColors, SceneBadge, useResponsiveLayout } from "./shared";

type BrowserShowcaseData = z.infer<typeof BrowserShowcaseSceneSchema>;
type BrowserStep = z.infer<typeof BrowserStepSchema>;

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const CinematicStepsShowcase: React.FC<{
  data: BrowserShowcaseData;
  steps: BrowserStep[];
  backdrop: BackdropVariant;
  accentColor: string;
}> = ({ data, steps, backdrop, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const colors = getTextColors(backdrop);

  const totalWeight = steps.reduce((acc, s) => acc + (s.weight ?? 1), 0);
  const ranges: Array<{ start: number; end: number; step: BrowserStep }> = [];
  let accW = 0;
  steps.forEach((step, idx) => {
    const start = Math.round((accW / totalWeight) * durationInFrames);
    accW += step.weight ?? 1;
    const end =
      idx === steps.length - 1
        ? durationInFrames
        : Math.round((accW / totalWeight) * durationInFrames);
    ranges.push({ start, end, step });
  });

  const activeIdx = Math.max(
    0,
    ranges.findIndex((r, i) => frame >= r.start && (frame < r.end || i === ranges.length - 1))
  );
  const currentRange = ranges[activeIdx];
  const currentStep = currentRange.step;
  const localFrame = Math.max(0, frame - currentRange.start);
  const stepDur = Math.max(30, currentRange.end - currentRange.start);

  // Header & browser spring entry
  const headerEnter = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 18, stiffness: 130 },
  });
  const browserEnter = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 20, stiffness: 110, mass: 0.9 },
  });

  // Gentle 3D tilt that flattens cleanly when zoomed in for readability
  const targetScale = currentStep.focus?.scale ?? 1;
  const targetX = currentStep.focus?.x ?? 0.5;
  const targetY = currentStep.focus?.y ?? 0.5;
  const baseTilt = currentStep.tilt ?? (targetScale > 1.12 ? 0 : -2.2);

  // Smooth zoom-in during the first 28 frames of each step, settle cleanly for teaching
  const zoomInP = interpolate(localFrame, [0, Math.min(32, Math.floor(stepDur * 0.3))], [0, 1], {
    ...clamp,
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  // Very subtle living drift (<= 0.025) so screen feels alive without hurting text legibility
  const gentleDrift = interpolate(localFrame, [0, stepDur], [0, 0.022], clamp);
  const scale = interpolate(zoomInP, [0, 1], [Math.max(1, targetScale * 0.92), targetScale]) + gentleDrift;

  // Frame dimensions inside 1920x1080
  const frameW = 1720;
  const frameH = 886;
  const barH = 42;
  const contentW = frameW;
  const contentH = frameH - barH; // 844px (~16:9 ratio matching 1920x1080)

  // Compute clamped pan offset in pixels so white/empty edges never expose inside browser
  const fx = interpolate(zoomInP, [0, 1], [0.5, targetX]);
  const fy = interpolate(zoomInP, [0, 1], [0.5, targetY]);
  const maxPanX = Math.max(0, (contentW * (scale - 1)) / 2);
  const maxPanY = Math.max(0, (contentH * (scale - 1)) / 2);
  const rawPanX = (0.5 - fx) * contentW * scale;
  const rawPanY = (0.5 - fy) * contentH * scale;
  const panX = Math.max(-maxPanX, Math.min(maxPanX, rawPanX));
  const panY = Math.max(-maxPanY, Math.min(maxPanY, rawPanY));

  // Optional vertical scroll for fullPage screenshots
  const scrollPct = currentStep.scrollToBottom
    ? interpolate(localFrame, [24, Math.max(48, stepDur - 24)], [0, 100], {
        ...clamp,
        easing: Easing.bezier(0.42, 0, 0.58, 1),
      })
    : 0;

  // Step cross-fade opacity
  const stepFadeIn =
    activeIdx === 0 ? 1 : interpolate(localFrame, [0, 14], [0, 1], clamp);
  const prevStep = activeIdx > 0 ? ranges[activeIdx - 1].step : null;

  // Subtle 3D float on overview beats, rock-solid flat when teaching details
  const floatY = baseTilt === 0 ? 0 : baseTilt + Math.sin(frame / (fps * 2.6)) * 0.7;
  const floatX = baseTilt === 0 ? 0 : 1.4 + Math.cos(frame / (fps * 3.1)) * 0.4;

  // Glass callout card animation per step
  const calloutEnter = spring({
    frame: Math.max(0, localFrame - 8),
    fps,
    config: { damping: 18, stiffness: 140 },
  });

  return (
    <AbsoluteFill>
      <StudioBackdrop variant={backdrop} accentColor={accentColor} />

      <AbsoluteFill
        style={{
          padding: "32px 100px 36px 100px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 18,
        }}
      >
        {/* Compact Top Header Bar */}
        <div
          style={{
            width: frameW,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 24,
            opacity: interpolate(headerEnter, [0, 0.5], [0, 1], clamp),
            transform: `translateY(${interpolate(headerEnter, [0, 1], [16, 0])}px)`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 18, minWidth: 0 }}>
            <SceneBadge text={data.badge} accentColor={accentColor} backdrop={backdrop} />
            <h2
              style={{
                margin: 0,
                fontFamily: FONT_DISPLAY,
                fontSize: 32,
                fontWeight: 800,
                letterSpacing: "-0.02em",
                color: backdrop === "light" ? "#07254A" : colors.primary,
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {data.title}
            </h2>
          </div>

          {/* Step progress pills */}
          {steps.length > 1 && (
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0 }}>
              {steps.map((_, idx) => {
                const isActive = idx === activeIdx;
                const isDone = idx < activeIdx;
                return (
                  <div
                    key={idx}
                    style={{
                      width: isActive ? 34 : 10,
                      height: 8,
                      borderRadius: 999,
                      backgroundColor: isActive
                        ? accentColor
                        : isDone
                          ? `${accentColor}66`
                          : "rgba(7, 37, 74, 0.14)",
                    }}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Main 16:9 Cinema Browser Container */}
        <div
          style={{
            width: frameW,
            height: frameH,
            position: "relative",
            opacity: interpolate(browserEnter, [0, 0.4], [0, 1], clamp),
            transform: `perspective(2200px) translateY(${interpolate(browserEnter, [0, 1], [36, 0])}px) scale(${interpolate(browserEnter, [0, 1], [0.96, 1])}) rotateX(${floatX}deg) rotateY(${floatY}deg)`,
            transformStyle: "preserve-3d",
            borderRadius: 20,
            backgroundColor: "#FFFFFF",
            boxShadow:
              "0 34px 80px -20px rgba(7, 37, 74, 0.22), 0 0 0 1px rgba(7, 37, 74, 0.08)",
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <BorderBeam
            borderRadius={20}
            borderWidth={2}
            colorFrom={accentColor}
            colorTo="#2A93F3"
            durationSec={6}
          />

          {/* Kurumsal Lacivert Browser Chrome Bar */}
          <div
            style={{
              height: barH,
              backgroundColor: "#07254A",
              borderBottom: "1px solid rgba(255, 255, 255, 0.10)",
              display: "flex",
              alignItems: "center",
              padding: "0 18px",
              gap: 14,
              flexShrink: 0,
            }}
          >
            <div style={{ display: "flex", gap: 7 }}>
              <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#E5484D" }} />
              <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#F5A524" }} />
              <div style={{ width: 11, height: 11, borderRadius: "50%", backgroundColor: "#16A34A" }} />
            </div>

            <div
              style={{
                flex: 1,
                maxWidth: 680,
                margin: "0 auto",
                height: 26,
                borderRadius: 8,
                backgroundColor: "rgba(255, 255, 255, 0.09)",
                border: "1px solid rgba(255, 255, 255, 0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: "rgba(255, 255, 255, 0.86)",
                fontSize: 12.5,
                fontFamily: FONT_UI,
                fontWeight: 500,
              }}
            >
              {data.url}
            </div>

            <div
              style={{
                fontSize: 11,
                fontFamily: FONT_UI,
                fontWeight: 600,
                color: "#BBD7FD",
                letterSpacing: "0.06em",
              }}
            >
              SUNUM ERP
            </div>
          </div>

          {/* Interactive Screenshot Viewport with Log-Space Pan/Zoom */}
          <div
            style={{
              position: "relative",
              width: contentW,
              height: contentH,
              backgroundColor: "#FFFFFF",
              overflow: "hidden",
            }}
          >
            {/* Previous step underneath during crossfade */}
            {prevStep && stepFadeIn < 1 && (
              <Img
                src={staticFile(prevStep.screenshot)}
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: prevStep.scrollToBottom ? "cover" : "contain",
                  objectPosition: prevStep.scrollToBottom ? "center bottom" : "center center",
                }}
              />
            )}

            {/* Active step screenshot with smooth zoom & pan */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: stepFadeIn,
                transform: `translate3d(${panX}px, ${panY}px, 0) scale(${scale})`,
                transformOrigin: "center center",
              }}
            >
              <Img
                src={staticFile(currentStep.screenshot)}
                style={{
                  width: "100%",
                  height: currentStep.scrollToBottom ? "auto" : "100%",
                  objectFit: currentStep.scrollToBottom ? undefined : "cover",
                  objectPosition: currentStep.scrollToBottom
                    ? undefined
                    : "top center",
                  transform: currentStep.scrollToBottom
                    ? `translateY(-${scrollPct * 0.42}%)`
                    : undefined,
                  display: "block",
                }}
              />
            </div>

            {/* Subtle edge vignette only when zoomed in, keeping focus crisp */}
            {targetScale > 1.15 && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                  background:
                    "radial-gradient(ellipse 76% 74% at 50% 50%, transparent 58%, rgba(7, 37, 74, 0.14) 100%)",
                }}
              />
            )}

            {/* Animated Cursor when step defines a click action */}
            {currentStep.cursor && (
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  pointerEvents: "none",
                }}
              >
                <AnimatedCursor
                  from={{
                    x: currentStep.cursor.fromX * contentW,
                    y: currentStep.cursor.fromY * contentH,
                  }}
                  to={{
                    x: currentStep.cursor.toX * contentW,
                    y: currentStep.cursor.toY * contentH,
                  }}
                  startFrame={currentRange.start + 14}
                  arriveFrame={currentRange.start + 46}
                  clickFrame={currentRange.start + 54}
                  rippleColor={accentColor}
                  label={currentStep.cursor.label}
                />
              </div>
            )}

            {/* Floating Glassmorphism Callout Card */}
            {currentStep.label && (
              <div
                style={{
                  position: "absolute",
                  left: 26,
                  bottom: 24,
                  maxWidth: 560,
                  padding: "14px 22px",
                  borderRadius: 16,
                  backgroundColor: "rgba(255, 255, 255, 0.93)",
                  backdropFilter: "blur(18px)",
                  WebkitBackdropFilter: "blur(18px)",
                  border: "1px solid #BBD7FD",
                  boxShadow: "0 16px 40px -12px rgba(7, 37, 74, 0.22)",
                  display: "flex",
                  flexDirection: "column",
                  gap: 4,
                  opacity: interpolate(calloutEnter, [0, 0.5], [0, 1], clamp),
                  transform: `translateY(${interpolate(calloutEnter, [0, 1], [18, 0])}px)`,
                  zIndex: 35,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: "50%",
                      backgroundColor: accentColor,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: FONT_DISPLAY,
                      fontSize: 18,
                      fontWeight: 700,
                      color: "#07254A",
                    }}
                  >
                    {currentStep.label}
                  </span>
                </div>
                {currentStep.detail && (
                  <span
                    style={{
                      fontFamily: FONT_UI,
                      fontSize: 14.5,
                      fontWeight: 500,
                      lineHeight: 1.4,
                      color: "#33445E",
                      paddingLeft: 19,
                    }}
                  >
                    {currentStep.detail}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

export const BrowserShowcaseScene: React.FC<{
  data: BrowserShowcaseData;
  backdrop: BackdropVariant;
  accentColor: string;
}> = ({ data, backdrop, accentColor }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const layout = useResponsiveLayout();
  const colors = getTextColors(backdrop);

  if (data.steps && data.steps.length > 0) {
    return (
      <CinematicStepsShowcase
        data={data}
        steps={data.steps}
        backdrop={backdrop}
        accentColor={accentColor}
      />
    );
  }

  const textEnter = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const browserW = layout.isPortrait ? 950 : layout.isSquare ? 900 : 1040;
  const browserH = layout.isPortrait ? 600 : layout.isSquare ? 520 : 620;

  return (
    <AbsoluteFill>
      <StudioBackdrop variant={backdrop} accentColor={accentColor} />
      <AbsoluteFill
        style={{
          padding: `${layout.padY}px ${layout.padX}px`,
          display: "flex",
          flexDirection: layout.isLandscape ? "row" : "column",
          alignItems: "center",
          justifyContent: "space-between",
          gap: layout.isLandscape ? 56 : 36,
        }}
      >
        {/* Metin kolonu */}
        <div
          style={{
            flex: layout.isLandscape ? "0 0 600px" : "0 0 auto",
            width: layout.isLandscape ? 600 : "100%",
            display: "flex",
            flexDirection: "column",
            gap: 20,
            opacity: interpolate(textEnter, [0, 0.4], [0, 1], { extrapolateRight: "clamp" }),
            transform: `translateY(${interpolate(textEnter, [0, 1], [28, 0])}px)`,
          }}
        >
          <SceneBadge text={data.badge} accentColor={accentColor} backdrop={backdrop} />

          <h2
            style={{
              margin: 0,
              fontFamily: FONT_DISPLAY,
              fontSize: layout.h2Size,
              fontWeight: 800,
              lineHeight: 1.12,
              color: colors.primary,
            }}
          >
            {data.title}
          </h2>

          <p
            style={{
              margin: 0,
              fontFamily: FONT_UI,
              fontSize: layout.bodySize,
              lineHeight: 1.45,
              color: colors.secondary,
            }}
          >
            {data.subtitle}
          </p>

          {data.highlights.length > 0 && (
            <div style={{ display: "flex", flexDirection: "column", gap: 12, marginTop: 6 }}>
              {data.highlights.map((item, idx) => {
                const itemEnter = spring({
                  frame: Math.max(0, frame - (16 + idx * 6)),
                  fps,
                  config: { damping: 18, stiffness: 130 },
                });
                return (
                  <div
                    key={idx}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      opacity: interpolate(itemEnter, [0, 0.5], [0, 1], {
                        extrapolateRight: "clamp",
                      }),
                      transform: `translateX(${interpolate(itemEnter, [0, 1], [-16, 0])}px)`,
                    }}
                  >
                    <CheckCircle2 size={22} color={accentColor} />
                    <span
                      style={{
                        fontFamily: FONT_UI,
                        fontSize: 19,
                        fontWeight: 600,
                        color: colors.primary,
                      }}
                    >
                      {item}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* 3D Tarayıcı Çerçevesi */}
        <div
          style={{
            flex: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <BrowserMockup
            src={data.screenshot}
            url={data.url}
            title={data.title}
            width={browserW}
            height={browserH}
            tiltY={layout.isLandscape ? -8 : 0}
            tiltX={4}
            delayFrames={10}
          />
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
