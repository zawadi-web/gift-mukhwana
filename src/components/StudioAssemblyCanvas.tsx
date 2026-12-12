"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface StudioAssemblyCanvasProps {
  progressRef: React.MutableRefObject<number>;
}

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

function subProgress(p: number, start: number, end: number): number {
  return easeOutCubic((p - start) / (end - start));
}

export const StudioAssemblyCanvas: React.FC<StudioAssemblyCanvasProps> = ({
  progressRef,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let lastW = 0;
    let lastH = 0;

    const studioImg = new Image();
    studioImg.src = "/images/hero-studio.jpg";

    const chairImg = new Image();
    chairImg.src = "/images/hero-stages/chair.jpg";

    // Offscreen processed canvases
    let emptyRoomCanvas: HTMLCanvasElement | null = null;
    let chairCutoutCanvas: HTMLCanvasElement | null = null;

    const buildEmptyRoom = () => {
      if (!studioImg.complete || studioImg.naturalWidth === 0) return;
      const w = studioImg.naturalWidth;
      const h = studioImg.naturalHeight;
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;

      // 1. Draw the full room first
      octx.drawImage(studioImg, 0, 0);

      // 2. Paint out the furniture area on the right/bottom with warm sunlit plaster wall & oak floor
      // Top-right warm plaster wall
      const wallGrad = octx.createLinearGradient(w * 0.52, 0, w, h * 0.65);
      wallGrad.addColorStop(0, "#DED6C8");
      wallGrad.addColorStop(0.5, "#D6CCB9");
      wallGrad.addColorStop(1, "#CBBFA8");
      octx.fillStyle = wallGrad;
      octx.fillRect(w * 0.525, 0, w * 0.475, h * 0.68);

      // Soft sunlight diagonal beam on the empty plaster wall
      octx.save();
      octx.beginPath();
      octx.moveTo(w * 0.53, 0);
      octx.lineTo(w * 0.72, 0);
      octx.lineTo(w, h * 0.42);
      octx.lineTo(w, h * 0.68);
      octx.lineTo(w * 0.53, h * 0.25);
      octx.closePath();
      const sunWall = octx.createLinearGradient(w * 0.53, 0, w, h * 0.5);
      sunWall.addColorStop(0, "rgba(255, 248, 235, 0.35)");
      sunWall.addColorStop(1, "rgba(255, 244, 224, 0.05)");
      octx.fillStyle = sunWall;
      octx.fill();
      octx.restore();

      // Baseboard trim
      octx.fillStyle = "#EAE3D5";
      octx.fillRect(w * 0.525, h * 0.66, w * 0.475, h * 0.035);

      // Warm oak floor across the bottom (from window edge x=0.22 to right edge)
      const floorGrad = octx.createLinearGradient(0, h * 0.68, w, h);
      floorGrad.addColorStop(0, "#E0C8A8");
      floorGrad.addColorStop(0.45, "#CEB08A");
      floorGrad.addColorStop(1, "#B8946B");
      octx.fillStyle = floorGrad;
      octx.fillRect(w * 0.22, h * 0.69, w * 0.78, h * 0.31);

      // Subtle floorboard lines in perspective
      octx.strokeStyle = "rgba(120, 88, 52, 0.14)";
      octx.lineWidth = 1.5;
      for (let i = 1; i <= 6; i++) {
        const yStart = h * (0.69 + i * 0.05);
        octx.beginPath();
        octx.moveTo(w * 0.22, yStart);
        octx.lineTo(w, yStart + h * 0.04);
        octx.stroke();
      }

      emptyRoomCanvas = off;
    };

    const buildChairCutout = () => {
      if (!chairImg.complete || chairImg.naturalWidth === 0) return;
      const w = chairImg.naturalWidth;
      const h = chairImg.naturalHeight;
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      if (!octx) return;

      octx.drawImage(chairImg, 0, 0);
      const imgData = octx.getImageData(0, 0, w, h);
      const d = imgData.data;

      // Key out the pure white background cleanly
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        if (r > 236 && g > 236 && b > 236) {
          d[i + 3] = 0;
        } else if (r > 215 && g > 215 && b > 215) {
          const avg = (r + g + b) / 3;
          d[i + 3] = Math.round(((236 - avg) / 21) * 255);
        }
      }
      octx.putImageData(imgData, 0, 0);
      chairCutoutCanvas = off;
    };

    studioImg.onload = buildEmptyRoom;
    chairImg.onload = buildChairCutout;
    if (studioImg.complete) buildEmptyRoom();
    if (chairImg.complete) buildChairCutout();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      lastW = rect.width;
      lastH = rect.height;
    };

    resize();
    window.addEventListener("resize", resize);

    const draw = () => {
      const w = lastW;
      const h = lastH;
      if (w === 0 || h === 0) return;
      if (!studioImg.complete || studioImg.naturalWidth === 0) return;

      const p = clamp01(progressRef.current);
      const iw = studioImg.naturalWidth;
      const ih = studioImg.naturalHeight;

      // Compute object-cover transform matching the viewport
      const scale = Math.max(w / iw, h / ih);
      const drawW = iw * scale;
      const drawH = ih * scale;
      const offsetX = (w - drawW) / 2;
      const offsetY = (h - drawH) / 2;

      // Helper to draw a cropped region of studioImg at its exact assembled position + animated offset
      const drawStudioPiece = (
        rx: number,
        ry: number,
        rw: number,
        rh: number,
        t: number,
        dxPx: number,
        dyPx: number
      ) => {
        if (t <= 0.01) return;
        const sx = rx * iw;
        const sy = ry * ih;
        const sw = rw * iw;
        const sh = rh * ih;
        const dx = offsetX + rx * drawW + (1 - t) * dxPx;
        const dy = offsetY + ry * drawH + (1 - t) * dyPx;
        const dw = rw * drawW;
        const dh = rh * drawH;

        ctx.save();
        ctx.globalAlpha = clamp01(t * 1.25);
        ctx.drawImage(studioImg, sx, sy, sw, sh, dx, dy, dw, dh);
        ctx.restore();
      };

      // 0. Draw Empty Sunlit Room
      if (emptyRoomCanvas) {
        ctx.drawImage(emptyRoomCanvas, offsetX, offsetY, drawW, drawH);
      } else {
        ctx.drawImage(studioImg, offsetX, offsetY, drawW, drawH);
      }

      // Piece timings (0.0 -> 0.90)
      const deskT = subProgress(p, 0.04, 0.28);
      const chairT = subProgress(p, 0.2, 0.44);
      const monitorT = subProgress(p, 0.36, 0.6);
      const inputT = subProgress(p, 0.52, 0.74);
      const laptopT = subProgress(p, 0.66, 0.86);
      const lockT = subProgress(p, 0.84, 0.96);

      // 1. Desk rises into the empty room
      drawStudioPiece(0.31, 0.56, 0.69, 0.44, deskT, 0, 56);

      // 2. Transparent Ergonomic Chair glides in from the left
      if (chairT > 0.01 && chairCutoutCanvas) {
        const chW = drawW * 0.27;
        const chH = chW * (chairCutoutCanvas.height / chairCutoutCanvas.width);
        const chX = offsetX + drawW * 0.22 - (1 - chairT) * 90;
        const chY = offsetY + drawH * 0.5 + (1 - chairT) * 28;
        ctx.save();
        ctx.globalAlpha = clamp01(chairT * 1.25);
        ctx.drawImage(chairCutoutCanvas, chX, chY, chW, chH);
        ctx.restore();
      }

      // 3. Desk Lamp & Ultra-Wide Monitor drop onto the desk
      drawStudioPiece(0.49, 0.22, 0.34, 0.42, monitorT, 0, -64);

      // 4. Felt Mat, Keyboard, Mouse & Coffee Mug settle onto the desk
      drawStudioPiece(0.39, 0.59, 0.35, 0.24, inputT, 0, 30);

      // 5. Aluminum Laptop slides in on the right
      drawStudioPiece(0.72, 0.51, 0.24, 0.38, laptopT, 64, 18);

      // 6. Final seamless lock into the untouched full studio photo
      if (lockT > 0.01) {
        ctx.save();
        ctx.globalAlpha = lockT;
        ctx.drawImage(studioImg, offsetX, offsetY, drawW, drawH);
        ctx.restore();
      }
    };

    gsap.ticker.add(draw);

    return () => {
      gsap.ticker.remove(draw);
      window.removeEventListener("resize", resize);
    };
  }, [progressRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
    />
  );
};
