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
import { DataSyncArcs3D, Laptop3D, Tablet3D } from "../Devices3D";
import {
  GlassCardOverlay,
  SceneHeaderSafe,
  StudioBackdrop2D,
} from "../KineticUI";
import { useErpScreenTexture } from "../screens";
import { CameraRig3D, ContactShadowMesh, StudioEnvironment3D } from "../Stage3D";
import { BRAND, COPY_V4, FONT_UI, SCREEN_CROPS, SCREENS, VIDEO_V4 } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const Scene3StockSync: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const orderTex = useErpScreenTexture(SCREENS.omnichannel, SCREEN_CROPS.omnichannelOrderFocus, 18);
  const stockTex = useErpScreenTexture(SCREENS.stok, SCREEN_CROPS.stokRowsFocus, 20);

  const enter = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.9 },
  });

  // Camera slides smoothly from Order Tablet across data bridge into Stock Laptop
  const focusShift = interpolate(frame, [28, 175], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const camX = interpolate(focusShift, [0, 1], [-0.75, 0.55], CLAMP);
  const camY = interpolate(focusShift, [0, 1], [1.35, 0.85], CLAMP);
  const camZ = interpolate(focusShift, [0, 1], [13.4, 11.4], CLAMP);
  const targetX = interpolate(focusShift, [0, 1], [-0.08, 0.06], CLAMP);
  const targetY = interpolate(focusShift, [0, 1], [-0.32, -0.18], CLAMP);

  const syncSpin = (frame * 5) % 360;
  const arcProg = spring({
    frame: frame - 18,
    fps,
    config: { damping: 22, stiffness: 140 },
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
        <CameraRig3D position={[camX, camY, camZ]} target={[targetX, targetY, 0.1]} fov={34} />
        <StudioEnvironment3D mode="light" intensity={1.0} />

        {/* Background-Top Destination Inventory Laptop (Ekvator Kırmızı Gül 140 Demet) */}
        <ContactShadowMesh position={[0.08, -0.52, -0.15]} scale={[4.2, 2.8, 1]} opacity={0.44} />
        <Laptop3D
          screenTexture={stockTex}
          position={[0.08, interpolate(enter, [0, 1], [-0.75, -0.32], CLAMP), -1.0]}
          rotation={[0.06, -0.18 + focusShift * 0.24, 0]}
          scale={0.84}
          lidOpenDeg={108}
          finish="silver"
          rimGlow={BRAND.successGreen}
        />

        {/* Foreground-Bottom Source Order Tablet (TY-2026-88192) */}
        <ContactShadowMesh position={[-0.26, -1.85, 1.3]} scale={[2.6, 1.8, 1]} opacity={0.34} />
        <Tablet3D
          screenTexture={orderTex}
          position={[-0.26, interpolate(enter, [0, 1], [-1.85, -1.24], CLAMP) + Math.sin(frame / 20) * 0.04, 1.3]}
          rotation={[-0.14, 0.22 - focusShift * 0.14, -0.02]}
          scale={0.78}
        />

        {/* 3D Animated Data Arc along outer-left corridor from Order Tablet to Stock Laptop */}
        <DataSyncArcs3D
          progress={arcProg}
          pulseOffset={frame / 32}
          start={[-1.08, -1.0, 1.25]}
          end={[-1.4, 0.45, -0.78]}
          bendOffset={[-0.42, 0.05, 0.28]}
        />
      </ThreeCanvas>

      <SceneHeaderSafe
        badge={COPY_V4.scene3.badge}
        headline={COPY_V4.scene3.headline}
        highlight={COPY_V4.scene3.highlight}
        accent={BRAND.successGreen}
      />

      {/* Truthful Real-Data Ledger Card (No fake stock decrement animation) */}
      <GlassCardOverlay
        startFrame={36}
        accent={BRAND.successGreen}
        style={{
          position: "absolute",
          left: VIDEO_V4.safeSide,
          right: VIDEO_V4.safeSide,
          bottom: VIDEO_V4.safeBottom + 18,
          zIndex: 25,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <div
            style={{
              width: 56,
              height: 56,
              borderRadius: 18,
              background: "rgba(16, 185, 129, 0.14)",
              border: `1.5px solid ${BRAND.successGreen}`,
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
              stroke={BRAND.successGreen}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ transform: `rotate(${syncSpin}deg)` }}
            >
              <path d="M21 12a9 9 0 0 1-15.5 6.2L3 16" />
              <path d="M3 12a9 9 0 0 1 15.5-6.2L21 8" />
              <path d="M21 3v5h-5" />
              <path d="M3 21v-5h5" />
            </svg>
          </div>

          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: FONT_UI, fontSize: 25, fontWeight: 800, color: BRAND.navy }}>
              Ekvator Kırmızı Gül (1. Kalite - 60cm)
            </div>
            <div style={{ fontFamily: FONT_UI, fontSize: 20, fontWeight: 500, color: BRAND.textMuted, marginTop: 3 }}>
              {COPY_V4.scene3.syncNote}
            </div>
          </div>
        </div>

        {/* Real Table Snapshot Strip */}
        <div
          style={{
            marginTop: 16,
            paddingTop: 14,
            borderTop: "1px solid rgba(7, 37, 74, 0.1)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontFamily: FONT_UI,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <span style={{ fontSize: 20, fontWeight: 700, color: BRAND.navy }}>
            Stok: 140 Demet{" "}
            <span
              style={{
                marginLeft: 8,
                padding: "4px 12px",
                borderRadius: 999,
                fontSize: 16,
                background: "rgba(16, 185, 129, 0.15)",
                color: "#047857",
              }}
            >
              Yeterli
            </span>
          </span>
          <span style={{ fontSize: 20, fontWeight: 700, color: BRAND.azure }}>
            Toplam Envanter: ₺95.396 (Canlı)
          </span>
        </div>
      </GlassCardOverlay>
    </AbsoluteFill>
  );
};
