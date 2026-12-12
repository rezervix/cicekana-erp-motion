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

export const Scene4Warehouse: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const wmsTex = useErpScreenTexture(SCREENS.wms, SCREEN_CROPS.wmsClean);

  const enter = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.9 },
  });

  const orbit = interpolate(frame, [10, 175], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const camX = interpolate(orbit, [0, 1], [1.15, -0.35], CLAMP);
  const camY = interpolate(orbit, [0, 1], [2.25, 1.05], CLAMP);
  const camZ = interpolate(orbit, [0, 1], [12.1, 10.15], CLAMP);

  // 5 Step Sequential Progression
  const steps = COPY_V4.scene4.steps;
  const stepStart = 20;
  const stepDur = 24;
  const activeStep = Math.min(4, Math.max(0, Math.floor((frame - stepStart) / stepDur)));

  // Radial gauge animation up to exact ERP value 71%
  const gaugeProg = interpolate(frame, [20, 68], [0, 0.71], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const radius = 30;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference * (1 - gaugeProg);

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
        <CameraRig3D position={[camX, camY, camZ]} target={[0, 0.05, 0.25]} fov={34} />
        <StudioEnvironment3D mode="light" intensity={1.0} />
        <ContactShadowMesh position={[0, -1.05, 0.75]} scale={[4.8, 3.3, 1]} opacity={0.48} />

        <Laptop3D
          screenTexture={wmsTex}
          position={[0, interpolate(enter, [0, 1], [-1.45, -0.82], CLAMP), 0]}
          rotation={[0.05, interpolate(orbit, [0, 1], [0.24, -0.14], CLAMP), 0]}
          scale={1.0}
          lidOpenDeg={108}
          finish="graphite"
          rimGlow={BRAND.azureBright}
        />
      </ThreeCanvas>

      <SceneHeaderSafe
        badge={COPY_V4.scene4.badge}
        headline={COPY_V4.scene4.headline}
        highlight={COPY_V4.scene4.highlight}
        accent={BRAND.azure}
      />

      {/* Bottom Safe-Zone: %71 Radial Gauge + 5-Step Animated Pipeline */}
      <GlassCardOverlay
        startFrame={18}
        style={{
          position: "absolute",
          left: VIDEO_V4.safeSide,
          right: VIDEO_V4.safeSide,
          bottom: VIDEO_V4.safeBottom + 18,
          zIndex: 25,
        }}
      >
        {/* Top Summary Row with Exact %71 Raf Doluluk Oranı */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 18,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <svg width="72" height="72" viewBox="0 0 72 72">
              <circle
                cx="36"
                cy="36"
                r={radius}
                fill="none"
                stroke="rgba(7, 37, 74, 0.1)"
                strokeWidth="7"
              />
              <circle
                cx="36"
                cy="36"
                r={radius}
                fill="none"
                stroke={BRAND.azure}
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={dashOffset}
                transform="rotate(-90 36 36)"
              />
              <text
                x="36"
                y="42"
                textAnchor="middle"
                fill={BRAND.navy}
                fontFamily={FONT_UI}
                fontSize="18"
                fontWeight="800"
              >
                %{Math.round(gaugeProg * 100)}
              </text>
            </svg>
            <div>
              <div style={{ fontFamily: FONT_UI, fontSize: 24, fontWeight: 800, color: BRAND.navy }}>
                Raf Doluluk Oranı (8/8)
              </div>
              <div style={{ fontFamily: FONT_UI, fontSize: 19, fontWeight: 600, color: BRAND.textMuted }}>
                5 Bekleyen Görev • 2 Aktif Transferler
              </div>
            </div>
          </div>
        </div>

        {/* 5-Step Progress Track */}
        <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
          {steps.map((_, idx) => {
            const p = interpolate(
              frame,
              [stepStart + idx * stepDur, stepStart + (idx + 1) * stepDur],
              [0, 1],
              CLAMP
            );
            return (
              <div
                key={idx}
                style={{
                  flex: 1,
                  height: 8,
                  borderRadius: 999,
                  background: "rgba(7, 37, 74, 0.1)",
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    width: `${p * 100}%`,
                    height: "100%",
                    background: `linear-gradient(90deg, ${BRAND.azure}, ${BRAND.azureBright})`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* Active Step Pill + Sequence Labels */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <span style={{ fontFamily: FONT_UI, fontSize: 23, fontWeight: 800, color: BRAND.azure }}>
            {steps[activeStep]}
          </span>
          <span style={{ fontFamily: FONT_UI, fontSize: 18, fontWeight: 700, color: BRAND.textMuted }}>
            Adım {activeStep + 1} / 5
          </span>
        </div>
      </GlassCardOverlay>
    </AbsoluteFill>
  );
};
