import React from "react";
import {
  AbsoluteFill,
  Img,
  staticFile,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND, DISCLAIMER, LOGO } from "./content";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

export const CARD = { x: 50, y: 620, w: 980, h: 680, bar: 56 };

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = Math.sin(frame / 90) * 30;
  return (
    <AbsoluteFill style={{ background: BRAND.white }}>
      <div
        style={{
          position: "absolute",
          width: 1400,
          height: 1400,
          borderRadius: "50%",
          left: -700 + drift,
          top: 1000,
          background: `radial-gradient(circle, ${BRAND.gray100} 0%, rgba(255,255,255,0) 65%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 900,
          height: 900,
          borderRadius: "50%",
          right: -450 - drift,
          top: -300,
          background: `radial-gradient(circle, ${BRAND.yellow}22 0%, rgba(255,255,255,0) 65%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/** Sahne giriş/çıkışı: hafif kayma + opaklık. */
export const SceneShell: React.FC<{
  duration: number;
  children: React.ReactNode;
}> = ({ duration, children }) => {
  const frame = useCurrentFrame();
  const out = interpolate(frame, [duration - 8, duration], [1, 0], clamp);
  const y = interpolate(frame, [duration - 8, duration], [0, -40], {
    ...clamp,
    easing: Easing.in(Easing.cubic),
  });
  return (
    <AbsoluteFill style={{ opacity: out, transform: `translateY(${y}px)` }}>
      {children}
    </AbsoluteFill>
  );
};

export const Headline: React.FC<{
  kicker: string;
  text: string;
  accent?: string;
}> = ({ kicker, text, accent = BRAND.yellow }) => {
  const frame = useCurrentFrame();
  const lines = text.split("\n");
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: 250,
        fontFamily: BRAND.font,
      }}
    >
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 14,
          opacity: interpolate(frame, [0, 10], [0, 1], clamp),
        }}
      >
        <div style={{ width: 14, height: 14, borderRadius: 7, background: accent }} />
        <span
          style={{
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 4,
            color: BRAND.gray500,
          }}
        >
          {kicker}
        </span>
      </div>
      {lines.map((l, i) => {
        const p = interpolate(frame, [4 + i * 4, 20 + i * 4], [0, 1], {
          ...clamp,
          easing: Easing.out(Easing.cubic),
        });
        return (
          <div key={i} style={{ overflow: "hidden", paddingBottom: 16, marginBottom: -16 }}>
            <div
              style={{
                fontSize: 84,
                lineHeight: 1.1,
                fontWeight: 800,
                letterSpacing: -2,
                whiteSpace: "nowrap",
                color: BRAND.ink,
                transform: `translateY(${(1 - p) * 100}%)`,
              }}
            >
              {l}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Gerçek ekranı taşıyan tarayıcı çerçevesi. */
export const BrowserCard: React.FC<{
  title: string;
  children: React.ReactNode;
  delay?: number;
}> = ({ title, children, delay = 2 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - delay, fps, config: { damping: 200 } });
  return (
    <div
      style={{
        position: "absolute",
        left: CARD.x,
        top: CARD.y,
        width: CARD.w,
        height: CARD.h + CARD.bar,
        borderRadius: 28,
        overflow: "hidden",
        background: BRAND.white,
        boxShadow: "0 40px 90px rgba(15,52,48,0.22), 0 0 0 1px rgba(15,52,48,0.08)",
        transform: `translateY(${(1 - p) * 120}px) scale(${0.94 + 0.06 * p})`,
        opacity: p,
      }}
    >
      <div
        style={{
          height: CARD.bar,
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "0 24px",
          background: BRAND.gray50,
          borderBottom: `1px solid ${BRAND.gray100}`,
          fontFamily: BRAND.font,
        }}
      >
        {["#E5E7E6", "#E5E7E6", "#E5E7E6"].map((c, i) => (
          <div key={i} style={{ width: 14, height: 14, borderRadius: 7, background: c }} />
        ))}
        <div
          style={{
            marginLeft: 18,
            padding: "6px 18px",
            borderRadius: 20,
            background: BRAND.white,
            border: `1px solid ${BRAND.gray100}`,
            fontSize: 22,
            fontWeight: 600,
            color: BRAND.gray500,
          }}
        >
          Çiçekana ERP · {title}
        </div>
      </div>
      {children}
    </div>
  );
};

export const Caption: React.FC<{ text: string; delay?: number }> = ({
  text,
  delay = 14,
}) => {
  const frame = useCurrentFrame();
  if (!text) return null;
  const p = interpolate(frame, [delay, delay + 12], [0, 1], {
    ...clamp,
    easing: Easing.out(Easing.cubic),
  });
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top: CARD.y + CARD.h + CARD.bar + 60,
        fontFamily: BRAND.font,
        fontSize: 40,
        lineHeight: 1.3,
        fontWeight: 500,
        color: BRAND.ink,
        opacity: p,
        transform: `translateY(${(1 - p) * 20}px)`,
      }}
    >
      {text}
    </div>
  );
};

/** Sarı vurgu etiketi (metin katmanı). */
export const Chip: React.FC<{
  text: string;
  from: number;
  to?: number;
  top: number;
  bg?: string;
  color?: string;
  icon?: React.ReactNode;
}> = ({ text, from, to, top, bg = BRAND.yellow, color = BRAND.green, icon }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({ frame: frame - from, fps, config: { damping: 18, stiffness: 160 } });
  const out = to === undefined ? 1 : interpolate(frame, [to, to + 8], [1, 0], clamp);
  return (
    <div
      style={{
        position: "absolute",
        left: 70,
        right: 70,
        top,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "20px 32px",
          borderRadius: 999,
          background: bg,
          color,
          fontFamily: BRAND.font,
          fontSize: 34,
          fontWeight: 700,
          boxShadow: "0 18px 40px rgba(15,52,48,0.18)",
          transform: `scale(${0.8 + 0.2 * p})`,
          opacity: Math.min(1, p * 1.4) * out,
        }}
      >
        {icon}
        {text}
      </div>
    </div>
  );
};

export const ProgressBar: React.FC<{ index: number; total: number; local: number; duration: number }> = ({
  index,
  total,
  local,
  duration,
}) => (
  <div style={{ position: "absolute", left: 70, right: 70, top: 150, display: "flex", gap: 10 }}>
    {new Array(total).fill(0).map((_, i) => {
      const fill = i < index ? 1 : i > index ? 0 : Math.min(1, local / duration);
      return (
        <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: BRAND.gray100, overflow: "hidden" }}>
          <div style={{ width: `${fill * 100}%`, height: "100%", background: BRAND.green }} />
        </div>
      );
    })}
  </div>
);

export const Disclaimer: React.FC = () => (
  <div
    style={{
      position: "absolute",
      left: 70,
      right: 70,
      bottom: 70,
      textAlign: "center",
      fontFamily: BRAND.font,
      fontSize: 22,
      color: BRAND.gray500,
    }}
  >
    {DISCLAIMER}
  </div>
);

/** Resmî logo: orijinal PNG, oran korunarak; yalnızca beyaz kenar boşluğu kadraj dışı. */
export const OfficialLogo: React.FC<{ width: number }> = ({ width }) => {
  const s = width / LOGO.crop.w;
  return (
    <div style={{ position: "relative", width, height: LOGO.crop.h * s, overflow: "hidden" }}>
      <Img
        src={staticFile(LOGO.src)}
        style={{
          position: "absolute",
          left: -LOGO.crop.x * s,
          top: -LOGO.crop.y * s,
          width: LOGO.srcW * s,
          height: LOGO.srcH * s,
        }}
      />
    </div>
  );
};