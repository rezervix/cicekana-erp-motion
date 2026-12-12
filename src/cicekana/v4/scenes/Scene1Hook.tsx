import React from "react";
import { ThreeCanvas } from "@remotion/three";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Laptop3D } from "../Devices3D";
import {
  GlassCardOverlay,
  SceneHeaderSafe,
  StudioBackdrop2D,
} from "../KineticUI";
import { useErpScreenTexture } from "../screens";
import { CameraRig3D, ContactShadowMesh, StudioEnvironment3D } from "../Stage3D";
import { BRAND, COPY_V4, FONT_UI, SCREEN_CROPS, SCREENS, VIDEO_V4 } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const laptopTex = useErpScreenTexture(SCREENS.satinAlma, SCREEN_CROPS.satinAlmaClean);

  // Smooth lid opening + heroic arrival
  const enter = spring({
    frame: frame - 6,
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.95 },
  });

  // Push-in toward TÜKENDİ (0 STOK) lower-left area inside laptop screen
  const pushIn = interpolate(frame, [32, 115], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const lidDeg = interpolate(enter, [0, 1], [72, 108], CLAMP);
  const rotY = interpolate(enter, [0, 1], [-0.42, -0.14], CLAMP) + pushIn * 0.08;
  const rotX = interpolate(enter, [0, 1], [0.16, 0.04], CLAMP);
  const deviceY = interpolate(enter, [0, 1], [-1.35, -0.82], CLAMP);

  const camX = interpolate(pushIn, [0, 1], [0.82, 0.0], CLAMP);
  const camY = interpolate(pushIn, [0, 1], [2.15, 0.98], CLAMP);
  const camZ = interpolate(pushIn, [0, 1], [12.1, 10.15], CLAMP);
  const targetX = interpolate(pushIn, [0, 1], [0.0, 0.0], CLAMP);
  const targetY = interpolate(pushIn, [0, 1], [0.18, 0.1], CLAMP);

  // Critical pulse indicator
  const pulse = 0.65 + 0.35 * Math.sin(frame / 5);

  return (
    <AbsoluteFill>
      <StudioBackdrop2D variant="dark" />

      {/* Real WebGL 3D Studio Stage */}
      <ThreeCanvas
        width={width}
        height={height}
        dpr={1}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        <CameraRig3D position={[camX, camY, camZ]} target={[targetX, targetY, 0.25]} fov={34} />
        <StudioEnvironment3D mode="dark" intensity={1.08} />
        <ContactShadowMesh position={[0, deviceY - 0.14, 0.85]} scale={[4.8, 3.3, 1]} opacity={0.78} />
        <Laptop3D
          screenTexture={laptopTex}
          position={[0, deviceY, 0]}
          rotation={[rotX, rotY, 0]}
          scale={1.0}
          lidOpenDeg={lidDeg}
          finish="graphite"
          rimGlow={BRAND.alertRed}
        />
      </ThreeCanvas>

      {/* Top Safe-Zone Kinetic Typography */}
      <SceneHeaderSafe
        badge={COPY_V4.scene1.badge}
        headline={COPY_V4.scene1.headline}
        highlight={COPY_V4.scene1.highlight}
        accent={BRAND.alertRed}
        darkSurface
        subline={COPY_V4.scene1.sub}
      />

      {/* Bottom Infographic: Real Threshold Alert Bar (Gold Varaklı Silindir Şapka Kutusu) */}
      <GlassCardOverlay
        startFrame={36}
        dark
        accent={BRAND.alertRed}
        style={{
          position: "absolute",
          left: VIDEO_V4.safeSide,
          right: VIDEO_V4.safeSide,
          bottom: VIDEO_V4.safeBottom + 24,
          zIndex: 25,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                width: 18,
                height: 18,
                borderRadius: "50%",
                background: BRAND.alertRed,
                boxShadow: `0 0 ${14 + pulse * 10}px ${BRAND.alertRed}`,
                opacity: pulse,
                flexShrink: 0,
              }}
            />
            <div>
              <div
                style={{
                  fontFamily: FONT_UI,
                  fontSize: 30,
                  fontWeight: 800,
                  color: BRAND.studioWhite,
                  letterSpacing: -0.3,
                }}
              >
                TÜKENDİ (0 STOK)
              </div>
              <div
                style={{
                  fontFamily: FONT_UI,
                  fontSize: 21,
                  fontWeight: 500,
                  color: "rgba(248, 250, 252, 0.72)",
                  marginTop: 2,
                }}
              >
                Gold Varaklı Silindir Şapka Kutusu (Büyük Boy)
              </div>
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT_UI,
              fontSize: 21,
              fontWeight: 700,
              color: "#FCA5A5",
              padding: "8px 16px",
              borderRadius: 999,
              background: "rgba(239, 68, 68, 0.2)",
              border: "1px solid rgba(239, 68, 68, 0.45)",
              whiteSpace: "nowrap",
            }}
          >
            3 Kritik Uyarı
          </div>
        </div>

        {/* Truthful ROP / Safety Stock Gauge */}
        <div style={{ marginTop: 18 }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              fontFamily: FONT_UI,
              fontSize: 19,
              fontWeight: 600,
              color: "rgba(248, 250, 252, 0.78)",
              marginBottom: 8,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            <span style={{ color: "#FCA5A5" }}>Kullanılabilir: 0 Adet</span>
            <span>Güvenlik (SS): 12 Adet</span>
            <span>ROP Eşiği: 42 Adet</span>
          </div>
          <div
            style={{
              height: 10,
              borderRadius: 999,
              background: "rgba(255, 255, 255, 0.12)",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* SS Marker */}
            <div
              style={{
                position: "absolute",
                left: "28%",
                top: 0,
                bottom: 0,
                width: 3,
                background: BRAND.amber,
              }}
            />
            {/* ROP Marker */}
            <div
              style={{
                position: "absolute",
                left: "98%",
                top: 0,
                bottom: 0,
                width: 4,
                background: BRAND.azureBright,
              }}
            />
          </div>
        </div>
      </GlassCardOverlay>
    </AbsoluteFill>
  );
};
