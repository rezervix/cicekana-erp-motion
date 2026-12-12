import React from "react";
import { Easing, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { BRAND } from "./content";

export const SRC_W = 1366;
export const SRC_H = 768;

export type Rect = { x: number; y: number; w: number; h: number };
export type CamKey = { f: number; r: Rect };
export type Highlight = {
  r: Rect;
  from: number;
  to?: number;
  color?: string;
  fill?: string;
};

const ease = Easing.bezier(0.65, 0, 0.35, 1);

const camAt = (frame: number, keys: CamKey[]): Rect => {
  if (frame <= keys[0].f) return keys[0].r;
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (frame <= b.f) {
      const t = ease((frame - a.f) / (b.f - a.f));
      // Ölçek log-uzayda; daha doğal zoom.
      const lerp = (p: number, q: number) => p + (q - p) * t;
      const lw = Math.exp(lerp(Math.log(a.r.w), Math.log(b.r.w)));
      const lh = Math.exp(lerp(Math.log(a.r.h), Math.log(b.r.h)));
      const cx = lerp(a.r.x + a.r.w / 2, b.r.x + b.r.w / 2);
      const cy = lerp(a.r.y + a.r.h / 2, b.r.y + b.r.h / 2);
      return { x: cx - lw / 2, y: cy - lh / 2, w: lw, h: lh };
    }
  }
  return keys[keys.length - 1].r;
};

/**
 * Gerçek ERP ekran görüntüsünü değiştirmeden, sanal kamera ile gösterir.
 * clip: görüntünün gösterilecek kaynak alanı (demo bandı / AI baloncuğu dışarıda kalır).
 */
export const ScreenCamera: React.FC<{
  src: string;
  width: number;
  height: number;
  keys: CamKey[];
  clip: Rect;
  highlights?: Highlight[];
}> = ({ src, width, height, keys, clip, highlights = [] }) => {
  const frame = useCurrentFrame();
  const r = camAt(frame, keys);
  const s = Math.min(width / r.w, height / r.h);
  // Görünen alanı kırpma sınırına hapset: kadrajda gereksiz koyu boşluk kalmasın.
  const fit = (c: number, view: number, lo: number, size: number) =>
    view >= size ? lo + size / 2 : Math.min(Math.max(c, lo + view / 2), lo + size - view / 2);
  const cx = fit(r.x + r.w / 2, width / s, clip.x, clip.w);
  const cy = fit(r.y + r.h / 2, height / s, clip.y, clip.h);
  const tx = width / 2 - cx * s;
  const ty = height / 2 - cy * s;

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        overflow: "hidden",
        background: BRAND.screenBg,
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: SRC_W,
          height: SRC_H,
          transformOrigin: "0 0",
          transform: `translate(${tx}px, ${ty}px) scale(${s})`,
        }}
      >
        <div
          style={{
            position: "absolute",
            left: clip.x,
            top: clip.y,
            width: clip.w,
            height: clip.h,
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile(src)}
            style={{
              position: "absolute",
              left: -clip.x,
              top: -clip.y,
              width: SRC_W,
              height: SRC_H,
            }}
          />
        </div>
        {highlights.map((h, i) => {
          const end = h.to ?? 99999;
          const op = interpolate(
            frame,
            [h.from, h.from + 8, end, end + 8],
            [0, 1, 1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          );
          const grow = interpolate(frame, [h.from, h.from + 12], [6, 0], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });
          const pad = 4 + grow;
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: h.r.x - pad,
                top: h.r.y - pad,
                width: h.r.w + pad * 2,
                height: h.r.h + pad * 2,
                borderRadius: 10,
                border: `${3 / s}px solid ${h.color ?? BRAND.yellow}`,
                background: h.fill ?? "transparent",
                boxShadow: `0 0 0 ${6 / s}px ${(h.color ?? BRAND.yellow) + "33"}`,
                opacity: op,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};

