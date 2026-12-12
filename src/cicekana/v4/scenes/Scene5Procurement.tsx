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

export const Scene5Procurement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const ropTex = useErpScreenTexture(SCREENS.satinAlma, SCREEN_CROPS.satinAlmaClean);

  const enter = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.9 },
  });

  // Sweep smoothly from full table overview toward right-hand "80 Adet · ₺5.440 · Sipariş Aç" without clipping bezels
  const push = interpolate(frame, [16, 135], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const camX = interpolate(push, [0, 1], [-0.55, 0.3], CLAMP);
  const camY = interpolate(push, [0, 1], [1.85, 0.92], CLAMP);
  const camZ = interpolate(push, [0, 1], [12.1, 10.15], CLAMP);
  const targetX = interpolate(push, [0, 1], [-0.05, 0.08], CLAMP);
  const targetY = interpolate(push, [0, 1], [0.06, -0.02], CLAMP);

  const btnPulse = spring({
    frame: frame - 42,
    fps,
    config: { damping: 16, stiffness: 180 },
  });

  return (
    <AbsoluteFill>
      <StudioBackdrop2D variant="light" />

      <ThreeCanvas
        width={width}
        height={height}
        dpr={1}
        gl={{ antialias: true, alpha: true }}
        style={{ position: "absolute", inset: 0 }}
      >
        <CameraRig3D position={[camX, camY, camZ]} target={[targetX, targetY, 0.25]} fov={34} />
        <StudioEnvironment3D mode="light" intensity={1.0} />
        <ContactShadowMesh position={[0, -1.05, 0.75]} scale={[4.8, 3.3, 1]} opacity={0.48} />

        <Laptop3D
          screenTexture={ropTex}
          position={[0, interpolate(enter, [0, 1], [-1.35, -0.82], CLAMP), 0]}
          rotation={[0.04, interpolate(push, [0, 1], [-0.18, 0.14], CLAMP), 0]}
          scale={1.0}
          lidOpenDeg={108}
          finish="silver"
          rimGlow={BRAND.azure}
        />
      </ThreeCanvas>

      <SceneHeaderSafe
        badge={COPY_V4.scene5.badge}
        headline={COPY_V4.scene5.headline}
        highlight={COPY_V4.scene5.highlight}
        accent={BRAND.azure}
      />

      {/* Bottom Safe-Zone: Smart ROP Purchase Order Card */}
      <GlassCardOverlay
        startFrame={24}
        accent={BRAND.azure}
        style={{
          position: "absolute",
          left: VIDEO_V4.safeSide,
          right: VIDEO_V4.safeSide,
          bottom: VIDEO_V4.safeBottom + 18,
          zIndex: 25,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <div>
            <div style={{ fontFamily: FONT_UI, fontSize: 18, fontWeight: 700, color: BRAND.azure }}>
              OTOMATİK YENİDEN SİPARİŞ ÖNERİSİ
            </div>
            <div style={{ fontFamily: FONT_UI, fontSize: 25, fontWeight: 800, color: BRAND.navy, marginTop: 3 }}>
              80 Adet • Tahmini Tutar: ₺5.440
            </div>
            <div style={{ fontFamily: FONT_UI, fontSize: 19, fontWeight: 500, color: BRAND.textMuted, marginTop: 2 }}>
              Dinamik ROP Eşiği: 42 Adet • Güvenlik Stoğu: 12 Adet
            </div>
          </div>

          <div
            style={{
              padding: "16px 26px",
              borderRadius: 16,
              background: `linear-gradient(135deg, ${BRAND.successGreen} 0%, #059669 100%)`,
              color: "#FFFFFF",
              fontFamily: FONT_UI,
              fontSize: 22,
              fontWeight: 800,
              whiteSpace: "nowrap",
              boxShadow: "0 14px 30px rgba(16, 185, 129, 0.35)",
              transform: `scale(${0.92 + 0.08 * btnPulse})`,
            }}
          >
            Sipariş Aç
          </div>
        </div>
      </GlassCardOverlay>
    </AbsoluteFill>
  );
};
