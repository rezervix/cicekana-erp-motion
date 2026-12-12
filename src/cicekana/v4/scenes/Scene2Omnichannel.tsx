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
import { DataSyncArcs3D, StudioMonitor3D, Tablet3D } from "../Devices3D";
import {
  GlassCardOverlay,
  SceneHeaderSafe,
  StudioBackdrop2D,
} from "../KineticUI";
import { useErpScreenTexture } from "../screens";
import { CameraRig3D, ContactShadowMesh, StudioEnvironment3D } from "../Stage3D";
import { BRAND, COPY_V4, FONT_UI, SCREEN_CROPS, SCREENS, VIDEO_V4 } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const CHANNELS = [
  { name: "Trendyol", dot: "#F97316" },
  { name: "Hepsiburada", dot: "#EA580C" },
  { name: "Shopify", dot: BRAND.successGreen },
  { name: "B2B", dot: BRAND.azure },
] as const;

export const Scene2Omnichannel: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, width, height } = useVideoConfig();

  const monitorTex = useErpScreenTexture(SCREENS.omnichannel, SCREEN_CROPS.omnichannelClean);
  const tabletTex = useErpScreenTexture(SCREENS.omnichannel, SCREEN_CROPS.omnichannelOrderFocus, 18);

  const enter = spring({
    frame,
    fps,
    config: { damping: 20, stiffness: 120, mass: 0.9 },
  });

  const orbit = interpolate(frame, [20, 175], [0, 1], {
    ...CLAMP,
    easing: Easing.inOut(Easing.cubic),
  });

  const floatY = Math.sin(frame / 18) * 0.06;

  // Sweep camera smoothly while keeping full Monitor + Tablet stacked inside 9:16 margins
  const camX = interpolate(orbit, [0, 1], [-0.85, 0.65], CLAMP);
  const camY = interpolate(orbit, [0, 1], [1.45, 0.72], CLAMP);
  const camZ = interpolate(orbit, [0, 1], [13.2, 11.4], CLAMP);
  const targetX = interpolate(orbit, [0, 1], [-0.08, 0.08], CLAMP);
  const targetY = interpolate(orbit, [0, 1], [-0.12, -0.26], CLAMP);

  const arcProgress = spring({
    frame: frame - 22,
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
        <CameraRig3D position={[camX, camY, camZ]} target={[targetX, targetY, 0.2]} fov={34} />
        <StudioEnvironment3D mode="light" intensity={0.95} />

        <ContactShadowMesh position={[-0.08, -0.92, -0.9]} scale={[4.2, 2.5, 1]} opacity={0.42} />
        <StudioMonitor3D
          screenTexture={monitorTex}
          position={[-0.08, interpolate(enter, [0, 1], [-1.35, -0.84], CLAMP), -1.1]}
          rotation={[0.04, 0.16 - orbit * 0.22, 0]}
          scale={0.8}
        />

        <ContactShadowMesh position={[0.24, -1.78, 1.3]} scale={[2.6, 1.8, 1]} opacity={0.36} />
        <Tablet3D
          screenTexture={tabletTex}
          position={[0.24, interpolate(enter, [0, 1], [-1.75, -1.12], CLAMP) + floatY, 1.3]}
          rotation={[-0.1, -0.22 + orbit * 0.16, 0.02]}
          scale={0.78}
        />

        <DataSyncArcs3D
          progress={arcProgress}
          pulseOffset={frame / 42}
          start={[1.18, 0.18, -0.9]}
          end={[1.05, -0.95, 1.25]}
          bendOffset={[0.45, -0.05, 0.35]}
        />
      </ThreeCanvas>

      <SceneHeaderSafe
        badge={COPY_V4.scene2.badge}
        headline={COPY_V4.scene2.headline}
        highlight={COPY_V4.scene2.highlight}
        accent={BRAND.azure}
      />

      {/* Bottom Safe-Zone: Real Omnichannel KPIs & Active Platforms */}
      <GlassCardOverlay
        startFrame={26}
        style={{
          position: "absolute",
          left: VIDEO_V4.safeSide,
          right: VIDEO_V4.safeSide,
          bottom: VIDEO_V4.safeBottom + 18,
          zIndex: 25,
        }}
      >
        {/* Platform Pills */}
        <div style={{ display: "flex", flexWrap: "wrap", gap: 10, marginBottom: 18 }}>
          {CHANNELS.map((ch, idx) => {
            const p = spring({
              frame: frame - (32 + idx * 5),
              fps,
              config: { damping: 20, stiffness: 190 },
            });
            return (
              <div
                key={ch.name}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 9,
                  padding: "8px 16px",
                  borderRadius: 999,
                  background: BRAND.slateLight,
                  border: "1px solid rgba(7, 37, 74, 0.1)",
                  fontFamily: FONT_UI,
                  fontSize: 20,
                  fontWeight: 700,
                  color: BRAND.navy,
                  opacity: p,
                  transform: `scale(${0.9 + 0.1 * p})`,
                }}
              >
                <span
                  style={{
                    width: 9,
                    height: 9,
                    borderRadius: "50%",
                    background: ch.dot,
                  }}
                />
                {ch.name}
              </div>
            );
          })}
        </div>

        {/* Real Verified ERP Metrics Row */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 12,
            paddingTop: 14,
            borderTop: "1px solid rgba(7, 37, 74, 0.1)",
            fontFamily: FONT_UI,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          <div>
            <div style={{ fontSize: 17, fontWeight: 600, color: BRAND.textMuted }}>AKTİF KANALLAR</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: BRAND.navy, marginTop: 2 }}>
              118 <span style={{ fontSize: 18, fontWeight: 600, color: BRAND.azure }}>Sip/G</span>
            </div>
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 600, color: BRAND.textMuted }}>GÜNLÜK CİRO</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: BRAND.successGreen, marginTop: 2 }}>
              ₺189.400
            </div>
          </div>
          <div>
            <div style={{ fontSize: 17, fontWeight: 600, color: BRAND.textMuted }}>KARGO SLA</div>
            <div style={{ fontSize: 30, fontWeight: 800, color: BRAND.navy, marginTop: 2 }}>
              %99 <span style={{ fontSize: 18, fontWeight: 600, color: BRAND.textMuted }}>14 Yolda</span>
            </div>
          </div>
        </div>
      </GlassCardOverlay>
    </AbsoluteFill>
  );
};
