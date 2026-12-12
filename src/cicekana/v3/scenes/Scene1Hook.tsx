import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DeviceMockup3D } from "../DeviceMockup3D";
import { KineticBadge, KineticTitle, VoiceoverCaption } from "../KineticText";
import { BRAND, SCREENS, TEXTS } from "../theme";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Entrance spring for 3D Laptop
  const laptopEntrance = spring({
    frame: frame - 16,
    fps,
    config: { damping: 14, stiffness: 120 },
  });

  const laptopTy = interpolate(laptopEntrance, [0, 1], [650, 0]);
  const laptopRx = interpolate(laptopEntrance, [0, 1], [32, 14]);
  const laptopRy = interpolate(laptopEntrance, [0, 1], [-28, -12]);
  const laptopScale = interpolate(laptopEntrance, [0, 1], [0.75, 1.05]);

  // Floating Alert Card spring (pops at frame 40)
  const alertSpring = spring({
    frame: frame - 40,
    fps,
    config: { damping: 12, stiffness: 180 },
  });

  return (
    <AbsoluteFill
      style={{
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Top Header & Kinetic Typography Hook */}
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
          text={TEXTS.scene1.badge}
          startFrame={2}
          color={BRAND.alertRed}
          bg={BRAND.alertRedBg}
        />

        <KineticTitle
          text="STOK BİTTİ...&#10;HABERİNİZ YOK MU?"
          startFrame={6}
          highlightWords={["BİTTİ...", "YOK"]}
          accentColor={BRAND.alertRed}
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
          screenshotSrc={SCREENS.satinAlma}
          width={920}
          transform={{
            translateX: 20,
            translateY: laptopTy,
            rotateX: laptopRx,
            rotateY: laptopRy,
            scale: laptopScale,
          }}
          camera={{
            x: 620,
            y: 440,
            zoom: 1.22,
          }}
          floatingElements={
            <div
              style={{
                position: "absolute",
                top: 230,
                left: 140,
                padding: "20px 32px",
                borderRadius: 20,
                background: "rgba(15, 23, 42, 0.95)",
                border: `2px solid ${BRAND.alertRed}`,
                boxShadow: `0 20px 50px -10px ${BRAND.alertRed}60`,
                display: "flex",
                alignItems: "center",
                gap: 18,
                transform: `scale(${alertSpring})`,
                opacity: alertSpring,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  background: BRAND.alertRed,
                  boxShadow: `0 0 16px ${BRAND.alertRed}`,
                }}
              />
              <div style={{ fontFamily: BRAND.fontFamily }}>
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 900,
                    letterSpacing: 1,
                    color: BRAND.alertRed,
                  }}
                >
                  TÜKENDİ (0 STOK)
                </div>
                <div
                  style={{
                    fontSize: 18,
                    color: "#94A3B8",
                    marginTop: 2,
                    fontWeight: 500,
                  }}
                >
                  Dinamik ROP Eşiğinin Altında
                </div>
              </div>
            </div>
          }
        />
      </div>

      {/* Subtitle / Voiceover Caption */}
      <VoiceoverCaption
        text={TEXTS.scene1.vo}
        startFrame={6}
        highlightWords={["Stok,", "sipariş", "tek", "merkezde."]}
      />
    </AbsoluteFill>
  );
};
