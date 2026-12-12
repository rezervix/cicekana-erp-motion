import React from "react";
import { Img, staticFile } from "remotion";
import { BRAND } from "./theme";

export interface MockupTransform {
  rotateX?: number;
  rotateY?: number;
  rotateZ?: number;
  scale?: number;
  translateX?: number;
  translateY?: number;
}

export interface CameraTarget {
  x: number; // Center X in 1366 coordinate space
  y: number; // Center Y in 768 coordinate space
  zoom: number; // 1.0 = entire screen, 1.5 = close-up, 2.0 = tight detail
}

interface DeviceMockup3DProps {
  screenshotSrc: string;
  transform: MockupTransform;
  camera?: CameraTarget;
  floatingElements?: React.ReactNode;
  width?: number;
}

const SRC_W = 1366;
const SRC_H = 768;

export const DeviceMockup3D: React.FC<DeviceMockup3DProps> = ({
  screenshotSrc,
  transform,
  camera = { x: SRC_W / 2, y: SRC_H / 2, zoom: 1.0 },
  floatingElements,
  width = 960,
}) => {
  const rx = transform.rotateX ?? 0;
  const ry = transform.rotateY ?? 0;
  const rz = transform.rotateZ ?? 0;
  const sc = transform.scale ?? 1;
  const tx = transform.translateX ?? 0;
  const ty = transform.translateY ?? 0;

  // 16:9 Screen proportions
  const screenW = width;
  const screenH = (width * 9) / 16;
  const bezelTop = 26;
  const bezelSide = 22;
  const bezelBottom = 30;

  const totalW = screenW + bezelSide * 2;
  const totalH = screenH + bezelTop + bezelBottom;

  // Dynamic light reflection that shifts with 3D rotation
  const glareX = 30 + ry * 1.5;

  // Calculate ERP camera positioning to ALWAYS fill the display completely
  const baseScale = Math.max(screenW / SRC_W, screenH / SRC_H);
  const zoom = Math.max(1.0, camera.zoom);
  const s = baseScale * zoom;

  // Clamped translation to avoid revealing empty space outside the 1366x768 image
  const targetTx = screenW / 2 - camera.x * s;
  const minTx = screenW - SRC_W * s;
  const maxTx = 0;
  const screenTx = Math.min(maxTx, Math.max(minTx, targetTx));

  const targetTy = screenH / 2 - camera.y * s;
  const minTy = screenH - SRC_H * s;
  const maxTy = 0;
  const screenTy = Math.min(maxTy, Math.max(minTy, targetTy));

  return (
    <div
      style={{
        position: "relative",
        width: totalW,
        height: totalH + 60,
        perspective: 1600,
        perspectiveOrigin: "50% 40%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
      }}
    >
      {/* 3D Transform Container */}
      <div
        style={{
          position: "relative",
          width: totalW,
          height: totalH,
          transformStyle: "preserve-3d",
          transform: `translate3d(${tx}px, ${ty}px, 0) scale(${sc}) rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg)`,
        }}
      >
        {/* Ambient & Contact Shadow */}
        <div
          style={{
            position: "absolute",
            left: 20,
            right: 20,
            bottom: -30,
            height: 60,
            borderRadius: "50%",
            background: "rgba(0, 18, 57, 0.45)",
            filter: "blur(32px)",
            transform: `translateZ(-80px) rotateX(85deg) scale(${1.1 - Math.abs(rx) * 0.01})`,
            pointerEvents: "none",
          }}
        />

        {/* Laptop Lid / Monitor Screen Frame */}
        <div
          style={{
            position: "relative",
            width: totalW,
            height: totalH,
            borderRadius: 24,
            background: "linear-gradient(145deg, #1E293B 0%, #0F172A 50%, #020617 100%)",
            boxShadow: `
              0 25px 50px -12px rgba(0, 18, 57, 0.5),
              0 0 0 2px rgba(255, 255, 255, 0.15),
              0 0 40px -10px ${BRAND.cyanGlow}
            `,
            overflow: "hidden",
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Top Bezel with Camera */}
          <div
            style={{
              height: bezelTop,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#0A0F1D",
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#1E293B",
                boxShadow: "inset 0 1px 2px rgba(0,0,0,0.8), 0 0 2px rgba(19,124,252,0.4)",
              }}
            />
          </div>

          {/* Screen Content Viewport */}
          <div
            style={{
              position: "relative",
              width: screenW,
              height: screenH,
              margin: "0 auto",
              overflow: "hidden",
              background: "#080C16",
            }}
          >
            {/* Real ERP Screenshot */}
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 0,
                width: SRC_W,
                height: SRC_H,
                transformOrigin: "0 0",
                transform: `translate(${screenTx}px, ${screenTy}px) scale(${s})`,
              }}
            >
              <Img
                src={staticFile(screenshotSrc)}
                style={{
                  width: SRC_W,
                  height: SRC_H,
                  display: "block",
                }}
              />
            </div>

            {/* Specular Glare / Glass Reflection */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: `linear-gradient(${glareX}deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.04) 35%, transparent 60%)`,
                mixBlendMode: "overlay",
                pointerEvents: "none",
              }}
            />
          </div>

          {/* Bottom Bezel with Brand Accent */}
          <div
            style={{
              height: bezelBottom,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#0A0F1D",
            }}
          >
            <div
              style={{
                fontSize: 12,
                fontWeight: 700,
                letterSpacing: 2,
                color: "rgba(255, 255, 255, 0.4)",
                fontFamily: BRAND.fontFamily,
              }}
            >
              ÇİÇEKANA ERP
            </div>
          </div>
        </div>

        {/* 3D Laptop Base / Bottom Deck */}
        <div
          style={{
            position: "absolute",
            bottom: -36,
            left: -30,
            right: -30,
            height: 44,
            borderRadius: "0 0 28px 28px",
            background: "linear-gradient(180deg, #334155 0%, #1E293B 40%, #0F172A 100%)",
            boxShadow: `
              0 14px 28px rgba(0, 0, 0, 0.4),
              inset 0 2px 3px rgba(255, 255, 255, 0.25)
            `,
            transform: "rotateX(75deg)",
            transformOrigin: "top center",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {/* Trackpad Notch */}
          <div
            style={{
              width: 120,
              height: 6,
              borderRadius: "0 0 4px 4px",
              background: "rgba(0, 0, 0, 0.6)",
              boxShadow: "0 1px 1px rgba(255, 255, 255, 0.15)",
            }}
          />
        </div>

        {/* Floating 3D Elements */}
        {floatingElements && (
          <div
            style={{
              position: "absolute",
              inset: 0,
              pointerEvents: "none",
              transformStyle: "preserve-3d",
              transform: "translateZ(80px)",
            }}
          >
            {floatingElements}
          </div>
        )}
      </div>
    </div>
  );
};
