import { useEffect, useState } from "react";
import { cancelRender, continueRender, delayRender, staticFile } from "remotion";
import * as THREE from "three";
import { BRAND, CropRect } from "./theme";

const TEX_W = 1920;
const TEX_H = 1080;

/**
 * Loads an ERP PNG screenshot via Remotion delayRender and renders a crisp,
 * aspect-locked 16:9 CanvasTexture onto #080A09 matte background with zero stretch.
 */
export function useErpScreenTexture(
  src: string,
  crop: CropRect,
  insetPadding = 28
): THREE.CanvasTexture | null {
  const [texture, setTexture] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    let active = true;
    let createdTexture: THREE.CanvasTexture | null = null;
    const handle = delayRender(`Loading 3D ERP texture: ${src}`);

    const img = new Image();
    img.crossOrigin = "anonymous";

    img.onload = () => {
      if (!active) {
        continueRender(handle);
        return;
      }

      const canvas = document.createElement("canvas");
      canvas.width = TEX_W;
      canvas.height = TEX_H;
      const ctx = canvas.getContext("2d");

      if (ctx) {
        // Fill exact ERP dark canvas tone so padding blends seamlessly
        ctx.fillStyle = BRAND.erpCanvas;
        ctx.fillRect(0, 0, TEX_W, TEX_H);

        // Aspect-preserving fit inside safe inset area
        const availW = TEX_W - insetPadding * 2;
        const availH = TEX_H - insetPadding * 2;
        const scale = Math.min(availW / crop.w, availH / crop.h);
        const drawW = crop.w * scale;
        const drawH = crop.h * scale;
        const dx = (TEX_W - drawW) / 2;
        const dy = (TEX_H - drawH) / 2;

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.drawImage(img, crop.x, crop.y, crop.w, crop.h, dx, dy, drawW, drawH);

        // Subtle dark hair-border to anchor the UI frame cleanly inside the glass screen
        ctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 2;
        ctx.strokeRect(dx, dy, drawW, drawH);

        // Soft clipped diagonal glass sheen strictly inside screen bounds
        const sheen = ctx.createLinearGradient(0, 0, TEX_W * 0.55, TEX_H * 0.65);
        sheen.addColorStop(0, "rgba(255, 255, 255, 0.025)");
        sheen.addColorStop(0.4, "rgba(255, 255, 255, 0.008)");
        sheen.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = sheen;
        ctx.fillRect(0, 0, TEX_W, TEX_H);
      }

      createdTexture = new THREE.CanvasTexture(canvas);
      createdTexture.colorSpace = THREE.SRGBColorSpace;
      createdTexture.anisotropy = 8;
      createdTexture.minFilter = THREE.LinearMipmapLinearFilter;
      createdTexture.magFilter = THREE.LinearFilter;
      createdTexture.generateMipmaps = true;
      createdTexture.needsUpdate = true;

      setTexture(createdTexture);
      continueRender(handle);
    };

    img.onerror = () => {
      if (active) {
        cancelRender(new Error(`Failed to load ERP screenshot texture: ${src}`));
      } else {
        continueRender(handle);
      }
    };

    img.src = staticFile(src);

    return () => {
      active = false;
      if (createdTexture) {
        createdTexture.dispose();
      }
    };
  }, [src, crop.x, crop.y, crop.w, crop.h, insetPadding]);

  return texture;
}

/**
 * Generates a soft elliptical contact-shadow texture so 3D hardware rests
 * naturally on the studio surface without sharp shadow-map aliasing.
 */
export function useContactShadowTexture(): THREE.CanvasTexture | null {
  const [tex, setTex] = useState<THREE.CanvasTexture | null>(null);

  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    if (ctx) {
      const grad = ctx.createRadialGradient(256, 256, 20, 256, 256, 245);
      grad.addColorStop(0, "rgba(7, 37, 74, 0.42)");
      grad.addColorStop(0.42, "rgba(7, 37, 74, 0.22)");
      grad.addColorStop(0.75, "rgba(7, 37, 74, 0.06)");
      grad.addColorStop(1, "rgba(7, 37, 74, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);
    }

    const canvasTex = new THREE.CanvasTexture(canvas);
    canvasTex.colorSpace = THREE.SRGBColorSpace;
    canvasTex.needsUpdate = true;
    setTex(canvasTex);

    return () => {
      canvasTex.dispose();
    };
  }, []);

  return tex;
}
