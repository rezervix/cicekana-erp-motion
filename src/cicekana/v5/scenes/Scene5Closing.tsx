import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { DarkStudioBackdropV5, OfficialLogoPlateV5 } from "../MotionUI";
import { BRAND_V5, COPY_V5, FONT_DISPLAY, FONT_UI, SCREENS_V5 } from "../theme";

const CLAMP = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const SUPPORTING_MODULES = [
  { src: SCREENS_V5.stok, title: "Stok & Envanter" },
  { src: SCREENS_V5.omnichannel, title: "Omnichannel Sipariş" },
  { src: SCREENS_V5.wms, title: "WMS Depo" },
] as const;

/**
 * Scene 5 (310 frames / 10.33s): Brand Hero + Official Logo + Live Demo CTA
 * Priority hierarchy:
 * 1. Official Çiçekana ERP Logo
 * 2. Main Slogan ("İşletmenizin Tamamını Görün.")
 * 3. Live Demo CTA ("İşletmenize Özel Canlı Demo Talep Edin.")
 * 4. Restrained supporting real ERP screens gently framing the unified center
 */
export const Scene5Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const modulesIn = spring({
    frame: frame - 4,
    fps,
    config: { damping: 24, stiffness: 130, mass: 0.9 },
  });

  const logoP = spring({
    frame: frame - 18,
    fps,
    config: { damping: 20, stiffness: 140, mass: 0.9 },
  });

  const headP = spring({
    frame: frame - 36,
    fps,
    config: { damping: 22, stiffness: 155 },
  });

  const ctaP = spring({
    frame: frame - 54,
    fps,
    config: { damping: 18, stiffness: 165 },
  });

  // Spoken tagline "Daha fazlasını hak edenler için." hits around local frame 204
  const tagP = spring({
    frame: frame - 196,
    fps,
    config: { damping: 24, stiffness: 150 },
  });

  // Gentle inward settle for the 3 supporting module thumbnails
  const converge = interpolate(frame, [0, 120], [0, 1], {
    ...CLAMP,
    easing: Easing.out(Easing.cubic),
  });
  const moduleAlpha = interpolate(frame, [4, 24, 130, 190], [0, 0.72, 0.45, 0.34], CLAMP);
  const auraPulse = 1 + 0.03 * Math.sin(frame / 16);

  return (
    <AbsoluteFill>
      <DarkStudioBackdropV5 accent={BRAND_V5.azure} />

      {/* Priority 4: Restrained Supporting Real ERP Screens framing the unified core */}
      <div
        style={{
          position: "absolute",
          top: 168,
          left: 48,
          right: 48,
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: 16,
          opacity: moduleAlpha,
          transform: `translateY(${interpolate(modulesIn, [0, 1], [-24, 0], CLAMP)}px) scale(${interpolate(converge, [0, 1], [1.03, 0.98], CLAMP)})`,
          pointerEvents: "none",
        }}
      >
        {SUPPORTING_MODULES.map((m) => (
          <div
            key={m.title}
            style={{
              borderRadius: 14,
              overflow: "hidden",
              border: "1px solid rgba(255, 255, 255, 0.14)",
              background: "#080D0B",
              boxShadow: "0 16px 36px rgba(0, 0, 0, 0.45)",
            }}
          >
            <div style={{ width: "100%", height: 175, overflow: "hidden", position: "relative" }}>
              <Img
                src={staticFile(m.src)}
                style={{
                  position: "absolute",
                  left: "-5%",
                  top: "-15%",
                  width: "110%",
                  height: "120%",
                  objectFit: "cover",
                  objectPosition: "center 30%",
                  display: "block",
                }}
              />
            </div>
            <div
              style={{
                padding: "7px 10px",
                fontFamily: FONT_UI,
                fontSize: 13,
                fontWeight: 700,
                color: BRAND_V5.textSecondary,
                background: "rgba(10, 18, 16, 0.95)",
                textAlign: "center",
              }}
            >
              {m.title}
            </div>
          </div>
        ))}
      </div>

      {/* Main Focal Stack: Official Logo -> Slogan -> Live Demo CTA */}
      <div
        style={{
          position: "absolute",
          top: 440,
          left: 56,
          right: 56,
          bottom: 240,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {/* Subtle volumetric aura behind official logo */}
        <div
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              width: 680,
              height: 380,
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(23,125,249,0.28) 0%, rgba(16,185,129,0.12) 48%, transparent 72%)",
              filter: "blur(42px)",
              transform: `scale(${logoP * auraPulse})`,
              opacity: logoP,
              pointerEvents: "none",
            }}
          />

          <div
            style={{
              transform: `translateY(${interpolate(logoP, [0, 1], [36, 0], CLAMP)}px) scale(${interpolate(logoP, [0, 1], [0.92, 1], CLAMP)})`,
              opacity: interpolate(logoP, [0, 0.35], [0, 1], CLAMP),
            }}
          >
            <OfficialLogoPlateV5 width={580} plateWidth={750} plateHeight={294} />
          </div>
        </div>

        {/* Brand Label */}
        <div
          style={{
            marginTop: 44,
            fontFamily: FONT_UI,
            fontSize: 20,
            fontWeight: 800,
            letterSpacing: 3.4,
            color: BRAND_V5.cyan,
            opacity: interpolate(headP, [0, 0.4], [0, 1], CLAMP),
            transform: `translateY(${interpolate(headP, [0, 1], [16, 0], CLAMP)}px)`,
          }}
        >
          {COPY_V5.scene5.brandLabel}
        </div>

        {/* Main Slogan */}
        <div
          style={{
            marginTop: 14,
            fontFamily: FONT_DISPLAY,
            fontSize: 58,
            fontWeight: 800,
            lineHeight: 1.14,
            letterSpacing: -1.1,
            color: BRAND_V5.textPrimary,
            textAlign: "center",
            whiteSpace: "pre-line",
            opacity: interpolate(headP, [0, 0.35], [0, 1], CLAMP),
            transform: `translateY(${interpolate(headP, [0, 1], [24, 0], CLAMP)}px)`,
          }}
        >
          {COPY_V5.scene5.headline}
        </div>

        {/* Primary Live Demo CTA Button */}
        <div
          style={{
            marginTop: 42,
            display: "inline-flex",
            alignItems: "center",
            gap: 16,
            padding: "24px 38px",
            borderRadius: 999,
            background: `linear-gradient(135deg, ${BRAND_V5.azure} 0%, ${BRAND_V5.emerald} 100%)`,
            border: "1.5px solid rgba(255, 255, 255, 0.38)",
            boxShadow: "0 20px 52px rgba(23, 125, 249, 0.45), 0 0 28px rgba(16, 185, 129, 0.25)",
            opacity: interpolate(ctaP, [0, 0.35], [0, 1], CLAMP),
            transform: `scale(${interpolate(ctaP, [0, 1], [0.9, 1], CLAMP)}) translateY(${interpolate(ctaP, [0, 1], [20, 0], CLAMP)}px)`,
          }}
        >
          <span
            style={{
              fontFamily: FONT_UI,
              fontSize: 27,
              fontWeight: 800,
              color: BRAND_V5.studioWhite,
              letterSpacing: -0.2,
            }}
          >
            {COPY_V5.scene5.cta}
          </span>
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </div>

        {/* Spoken closing tagline synced to 42.36s */}
        <div
          style={{
            marginTop: 28,
            fontFamily: FONT_UI,
            fontSize: 23,
            fontWeight: 500,
            color: BRAND_V5.textSecondary,
            letterSpacing: 0.2,
            opacity: interpolate(tagP, [0, 0.45], [0, 0.9], CLAMP),
            transform: `translateY(${interpolate(tagP, [0, 1], [14, 0], CLAMP)}px)`,
          }}
        >
          {COPY_V5.scene5.closingTag}
        </div>
      </div>
    </AbsoluteFill>
  );
};

