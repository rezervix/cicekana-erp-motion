import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DeviceMockup3D } from "../DeviceMockup3D";
import { KineticBadge, KineticTitle, VoiceoverCaption } from "../KineticText";
import { BRAND, SCREENS, TEXTS } from "../theme";

export const Scene4Warehouse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance motion
  const laptopEntrance = spring({
    frame: frame - 4,
    fps,
    config: { damping: 15, stiffness: 130 },
  });

  const laptopTy = interpolate(laptopEntrance, [0, 1], [300, 0]);
  const laptopRx = interpolate(laptopEntrance, [0, 1], [22, 10]);
  const laptopRy = interpolate(laptopEntrance, [0, 1], [18, -10]);
  const laptopScale = interpolate(laptopEntrance, [0, 1], [0.88, 1.02]);

  // 5 Process Steps
  const steps = TEXTS.scene4.steps;
  const stepStart = 16;
  const stepDuration = 18;
  const activeStepIdx = Math.min(
    4,
    Math.max(0, Math.floor((frame - stepStart) / stepDuration))
  );

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Top Header & Kinetic Typography */}
      <div
        style={{
          position: "absolute",
          top: 140,
          left: 70,
          right: 70,
          zIndex: 20,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        <KineticBadge
          text={TEXTS.scene4.badge}
          startFrame={2}
          color={BRAND.electricBlue}
          bg="rgba(19, 124, 252, 0.12)"
        />

        <KineticTitle
          text="DEPO OPERASYONU&#10;TEK AKIŞTA YÖNETİM"
          startFrame={6}
          highlightWords={["OPERASYONU", "AKIŞTA"]}
          accentColor={BRAND.electricBlue}
          fontSize={76}
          staggerFrames={5}
        />
      </div>

      {/* 3D Device Mockup Stage */}
      <div
        style={{
          position: "absolute",
          top: 600,
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 10,
        }}
      >
        <DeviceMockup3D
          screenshotSrc={SCREENS.wms}
          width={920}
          transform={{
            translateX: 0,
            translateY: laptopTy,
            rotateX: laptopRx,
            rotateY: laptopRy,
            scale: laptopScale,
          }}
          camera={{
            x: 683,
            y: 520,
            zoom: 1.35,
          }}
          floatingElements={
            <div
              style={{
                position: "absolute",
                bottom: 30,
                left: 40,
                right: 40,
                padding: "20px 26px",
                borderRadius: 22,
                background: "rgba(10, 15, 29, 0.95)",
                backdropFilter: "blur(16px)",
                border: `2px solid ${BRAND.electricBlue}`,
                boxShadow: `0 24px 60px -10px ${BRAND.cyanGlow}`,
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {/* Progress Stepper Bar */}
              <div style={{ display: "flex", gap: 8 }}>
                {steps.map((_, i) => {
                  const isDone = frame >= stepStart + (i + 1) * stepDuration;
                  const isActive = i === activeStepIdx;
                  const stepProgress = interpolate(
                    frame,
                    [stepStart + i * stepDuration, stepStart + (i + 1) * stepDuration],
                    [0, 1],
                    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
                  );

                  return (
                    <div
                      key={i}
                      style={{
                        flex: 1,
                        height: 8,
                        borderRadius: 4,
                        background: "rgba(255, 255, 255, 0.15)",
                        overflow: "hidden",
                      }}
                    >
                      <div
                        style={{
                          width: isDone ? "100%" : isActive ? `${stepProgress * 100}%` : "0%",
                          height: "100%",
                          background: BRAND.vibrantCyan,
                          boxShadow: isActive ? `0 0 10px ${BRAND.vibrantCyan}` : "none",
                        }}
                      />
                    </div>
                  );
                })}
              </div>

              {/* Active Step Indicator */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  fontFamily: BRAND.fontFamily,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      background: BRAND.vibrantCyan,
                      boxShadow: `0 0 12px ${BRAND.vibrantCyan}`,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 26,
                      fontWeight: 900,
                      color: "#FFFFFF",
                      letterSpacing: 0.5,
                    }}
                  >
                    {steps[activeStepIdx]}
                  </span>
                </div>

                <div
                  style={{
                    fontSize: 20,
                    fontWeight: 700,
                    color: BRAND.vibrantCyan,
                  }}
                >
                  Adım {activeStepIdx + 1} / 5
                </div>
              </div>
            </div>
          }
        />
      </div>

      {/* Subtitle / Voiceover Caption */}
      <VoiceoverCaption
        text={TEXTS.scene4.vo}
        startFrame={6}
        highlightWords={["Mal", "kabulden", "sevkiyata", "tek", "akışta"]}
      />
    </AbsoluteFill>
  );
};

