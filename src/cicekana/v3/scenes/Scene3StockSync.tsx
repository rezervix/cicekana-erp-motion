import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DeviceMockup3D } from "../DeviceMockup3D";
import { KineticBadge, KineticTitle, VoiceoverCaption } from "../KineticText";
import { BRAND, SCREENS, TEXTS } from "../theme";

export const Scene3StockSync: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera push-in onto the Ekvator Kırmızı Gül row
  const zoomIn = spring({
    frame: frame - 10,
    fps,
    config: { damping: 20, stiffness: 90 },
  });

  const laptopRx = interpolate(zoomIn, [0, 1], [18, 6]);
  const laptopRy = interpolate(zoomIn, [0, 1], [15, 0]);
  const laptopScale = interpolate(zoomIn, [0, 1], [0.92, 1.15]);
  const laptopTy = interpolate(zoomIn, [0, 1], [250, -40]);

  // Sync Card Entrance (pops at frame 50)
  const syncCardSpring = spring({
    frame: frame - 50,
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  // Sync icon rotation
  const syncRotation = (frame * 6) % 360;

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
          text={TEXTS.scene3.badge}
          startFrame={2}
          color={BRAND.successGreen}
          bg={BRAND.successGreenBg}
        />

        <KineticTitle
          text="SATIŞ ANINDA&#10;OTOMATİK GÜNCELLEME"
          startFrame={6}
          highlightWords={["SATIŞ", "OTOMATİK"]}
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
          screenshotSrc={SCREENS.stok}
          width={920}
          transform={{
            translateX: 0,
            translateY: laptopTy,
            rotateX: laptopRx,
            rotateY: laptopRy,
            scale: laptopScale,
          }}
          camera={{
            x: 640,
            y: 510,
            zoom: 1.45,
          }}
          floatingElements={
            <div
              style={{
                position: "absolute",
                top: 180,
                left: 60,
                right: 60,
                padding: "22px 30px",
                borderRadius: 22,
                background: "rgba(10, 15, 29, 0.95)",
                backdropFilter: "blur(16px)",
                border: `2px solid ${BRAND.electricBlue}`,
                boxShadow: `0 24px 60px -10px ${BRAND.cyanGlow}`,
                display: "flex",
                alignItems: "center",
                gap: 20,
                transform: `scale(${syncCardSpring})`,
                opacity: syncCardSpring,
              }}
            >
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: 16,
                  background: "rgba(19, 124, 252, 0.15)",
                  border: `1px solid ${BRAND.electricBlue}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg
                  width="28"
                  height="28"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke={BRAND.vibrantCyan}
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ transform: `rotate(${syncRotation}deg)` }}
                >
                  <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
                  <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" />
                  <path d="M21 3v5h-5" />
                  <path d="M3 21v-5h5" />
                </svg>
              </div>

              <div style={{ fontFamily: BRAND.fontFamily, flex: 1 }}>
                <div
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    color: "#FFFFFF",
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                  }}
                >
                  <span>GERÇEK ZAMANLI STOK</span>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 8,
                      background: BRAND.successGreenBg,
                      border: `1px solid ${BRAND.successGreen}40`,
                      fontSize: 16,
                      color: BRAND.successGreen,
                      fontWeight: 800,
                    }}
                  >
                    CANLI
                  </span>
                </div>
                <div
                  style={{
                    fontSize: 20,
                    color: "#94A3B8",
                    marginTop: 4,
                    fontWeight: 500,
                  }}
                >
                  {TEXTS.scene3.note}
                </div>
              </div>
            </div>
          }
        />
      </div>

      {/* Subtitle / Voiceover Caption */}
      <VoiceoverCaption
        text={TEXTS.scene3.vo}
        startFrame={6}
        highlightWords={["Satış", "anında", "otomatik", "güncellenir."]}
      />
    </AbsoluteFill>
  );
};

