import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { DeviceMockup3D } from "../DeviceMockup3D";
import { KineticBadge, KineticTitle, VoiceoverCaption } from "../KineticText";
import { BRAND, SCREENS, TEXTS } from "../theme";

export const Scene2Omnichannel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // 3D Motion transition
  const laptopEntrance = spring({
    frame: frame - 4,
    fps,
    config: { damping: 15, stiffness: 140 },
  });

  const laptopTy = interpolate(laptopEntrance, [0, 1], [400, 0]);
  const laptopRx = interpolate(laptopEntrance, [0, 1], [28, 12]);
  const laptopRy = interpolate(laptopEntrance, [0, 1], [-20, 15]);
  const laptopScale = interpolate(laptopEntrance, [0, 1], [0.85, 1.02]);

  // Staggered floating channel pills
  const channels = [
    { name: "Trendyol", color: "#F97316", top: 120, left: 60, delay: 18 },
    { name: "Hepsiburada", color: "#EA580C", top: 120, right: 60, delay: 24 },
    { name: "Shopify", color: "#10B981", top: 210, left: 90, delay: 30 },
    { name: "B2B Sipariş", color: BRAND.electricBlue, top: 210, right: 90, delay: 36 },
  ];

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
          text={TEXTS.scene2.badge}
          startFrame={2}
          color={BRAND.electricBlue}
          bg="rgba(19, 124, 252, 0.12)"
        />

        <KineticTitle
          text="TÜM KANALLAR&#10;TEK MERKEZDE"
          startFrame={6}
          highlightWords={["KANALLAR", "MERKEZDE"]}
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
          screenshotSrc={SCREENS.omnichannel}
          width={920}
          transform={{
            translateX: -20,
            translateY: laptopTy,
            rotateX: laptopRx,
            rotateY: laptopRy,
            scale: laptopScale,
          }}
          camera={{
            x: 650,
            y: 420,
            zoom: 1.18,
          }}
          floatingElements={
            <>
              {channels.map((ch, idx) => {
                const spr = spring({
                  frame: frame - ch.delay,
                  fps,
                  config: { damping: 14, stiffness: 180 },
                });
                const floatY = Math.sin((frame + idx * 20) / 15) * 8;

                return (
                  <div
                    key={ch.name}
                    style={{
                      position: "absolute",
                      top: ch.top + floatY,
                      left: ch.left !== undefined ? ch.left : undefined,
                      right: ch.right !== undefined ? ch.right : undefined,
                      padding: "14px 26px",
                      borderRadius: 16,
                      background: "rgba(10, 15, 29, 0.92)",
                      backdropFilter: "blur(12px)",
                      border: `2px solid ${ch.color}`,
                      boxShadow: `0 14px 35px -8px ${ch.color}50`,
                      display: "flex",
                      alignItems: "center",
                      gap: 12,
                      transform: `scale(${spr})`,
                      opacity: spr,
                    }}
                  >
                    <div
                      style={{
                        width: 12,
                        height: 12,
                        borderRadius: "50%",
                        background: ch.color,
                        boxShadow: `0 0 10px ${ch.color}`,
                      }}
                    />
                    <span
                      style={{
                        fontFamily: BRAND.fontFamily,
                        fontSize: 22,
                        fontWeight: 800,
                        color: "#FFFFFF",
                        letterSpacing: 0.5,
                      }}
                    >
                      {ch.name}
                    </span>
                  </div>
                );
              })}
            </>
          }
        />
      </div>

      {/* Subtitle / Voiceover Caption */}
      <VoiceoverCaption
        text={TEXTS.scene2.vo}
        startFrame={6}
        highlightWords={["Tüm", "pazaryeri", "anında", "elinizde."]}
      />
    </AbsoluteFill>
  );
};

