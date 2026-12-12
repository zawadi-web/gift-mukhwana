"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

interface WorkstationCanvasProps {
  progressRef: React.MutableRefObject<number>;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Face3D {
  points: Vec3[];
  color: string;
  stroke?: string;
  depth: number;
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

function projectPoint(
  v: Vec3,
  yaw: number,
  pitch: number,
  fov: number,
  camDist: number,
  cx: number,
  cy: number
): { x: number; y: number; z: number } {
  const cosY = Math.cos(yaw);
  const sinY = Math.sin(yaw);
  const cosP = Math.cos(pitch);
  const sinP = Math.sin(pitch);

  // Rotate around Y (yaw)
  const x1 = v.x * cosY - v.z * sinY;
  const z1 = v.x * sinY + v.z * cosY;

  // Rotate around X (pitch)
  const y2 = v.y * cosP - z1 * sinP;
  const z2 = v.y * sinP + z1 * cosP;

  const zCam = z2 + camDist;
  const scale = fov / Math.max(120, zCam);

  return {
    x: cx + x1 * scale,
    y: cy - y2 * scale,
    z: zCam,
  };
}

function addBox(
  faces: Face3D[],
  cx: number,
  cy: number,
  cz: number,
  w: number,
  h: number,
  d: number,
  colors: { top: string; front: string; side: string; stroke?: string }
) {
  const hw = w / 2;
  const hh = h / 2;
  const hd = d / 2;

  const p = {
    flt: { x: cx - hw, y: cy + hh, z: cz + hd },
    frt: { x: cx + hw, y: cy + hh, z: cz + hd },
    flb: { x: cx - hw, y: cy - hh, z: cz + hd },
    frb: { x: cx + hw, y: cy - hh, z: cz + hd },
    blt: { x: cx - hw, y: cy + hh, z: cz - hd },
    brt: { x: cx + hw, y: cy + hh, z: cz - hd },
    blb: { x: cx - hw, y: cy - hh, z: cz - hd },
    brb: { x: cx + hw, y: cy - hh, z: cz - hd },
  };

  // Top, Front, Right, Left, Back
  const defs: Array<{ pts: Vec3[]; color: string }> = [
    { pts: [p.blt, p.brt, p.frt, p.flt], color: colors.top },
    { pts: [p.flt, p.frt, p.frb, p.flb], color: colors.front },
    { pts: [p.frt, p.brt, p.brb, p.frb], color: colors.side },
    { pts: [p.blt, p.flt, p.flb, p.blb], color: colors.side },
    { pts: [p.brt, p.blt, p.blb, p.brb], color: colors.front },
  ];

  for (const def of defs) {
    faces.push({
      points: def.pts,
      color: def.color,
      stroke: colors.stroke,
      depth: 0,
    });
  }
}

export const WorkstationCanvas: React.FC<WorkstationCanvasProps> = ({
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

    const draw = (timeSec: number) => {
      const timeMs = timeSec * 1000;
      const p = progressRef.current;
      const w = lastW;
      const h = lastH;

      if (w > 0 && h > 0) {
        const bgGrad = ctx.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, "#141416");
        bgGrad.addColorStop(0.55, "#1B1B1F");
        bgGrad.addColorStop(1, "#26231F");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Warm architectural sunlight glow behind the workstation
        const stageCx = w >= 768 ? w * 0.69 : w * 0.5;
        const stageCy = w >= 768 ? h * 0.56 : h * 0.68;
        const sunGlow = ctx.createRadialGradient(
          stageCx,
          stageCy - 60,
          20,
          stageCx,
          stageCy,
          Math.max(w, h) * 0.45
        );
        sunGlow.addColorStop(0, `rgba(242, 134, 33, ${0.14 + p * 0.14})`);
        sunGlow.addColorStop(0.5, "rgba(233, 228, 216, 0.06)");
        sunGlow.addColorStop(1, "rgba(20, 20, 22, 0)");
        ctx.fillStyle = sunGlow;
        ctx.fillRect(0, 0, w, h);

        // Subtle architectural studio floor grid
        const yaw = -0.48 + p * 0.22;
        const pitch = -0.34 + p * 0.05;
        const fov = Math.min(w, h) * 0.92;
        const camDist = 660 - p * 90;

        ctx.strokeStyle = "rgba(250, 248, 244, 0.05)";
        ctx.lineWidth = 1;
        for (let gx = -320; gx <= 320; gx += 64) {
          const a = projectPoint({ x: gx, y: -120, z: -260 }, yaw, pitch, fov, camDist, stageCx, stageCy);
          const b = projectPoint({ x: gx, y: -120, z: 260 }, yaw, pitch, fov, camDist, stageCx, stageCy);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
        for (let gz = -260; gz <= 260; gz += 65) {
          const a = projectPoint({ x: -320, y: -120, z: gz }, yaw, pitch, fov, camDist, stageCx, stageCy);
          const b = projectPoint({ x: 320, y: -120, z: gz }, yaw, pitch, fov, camDist, stageCx, stageCy);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // Assembly timings synced to scroll progress (0 -> 1)
        const deskT = subProgress(p, 0.0, 0.28);
        const chairT = subProgress(p, 0.16, 0.48);
        const monitorT = subProgress(p, 0.36, 0.68);
        const laptopT = subProgress(p, 0.54, 0.82);
        const kbT = subProgress(p, 0.62, 0.88);
        const lampT = subProgress(p, 0.72, 0.96);

        const faces: Face3D[] = [];

        // 1. Desk (travertine/oak surface + matte charcoal legs)
        const deskYOffset = (1 - deskT) * -140;
        if (deskT > 0.02) {
          // Tabletop
          addBox(faces, 0, -10 + deskYOffset, 0, 290, 12, 130, {
            top: "#E9E4D8",
            front: "#CBBFA8",
            side: "#B8AB92",
            stroke: "rgba(20,20,22,0.18)",
          });
          // Desk legs
          addBox(faces, -126, -68 + deskYOffset, -48, 10, 104, 10, {
            top: "#2A2A30",
            front: "#1E1E22",
            side: "#161619",
          });
          addBox(faces, 126, -68 + deskYOffset, -48, 10, 104, 10, {
            top: "#2A2A30",
            front: "#1E1E22",
            side: "#161619",
          });
          addBox(faces, -126, -68 + deskYOffset, 48, 10, 104, 10, {
            top: "#2A2A30",
            front: "#1E1E22",
            side: "#161619",
          });
          addBox(faces, 126, -68 + deskYOffset, 48, 10, 104, 10, {
            top: "#2A2A30",
            front: "#1E1E22",
            side: "#161619",
          });
          // Desk mat
          addBox(faces, -10, -3 + deskYOffset, 16, 150, 2, 64, {
            top: "#222227",
            front: "#18181B",
            side: "#141416",
          });
        }

        // 2. Ergonomic Chair (glides in from front-left)
        if (chairT > 0.02) {
          const chX = -25 - (1 - chairT) * 140;
          const chZ = 95 + (1 - chairT) * 90;
          // Base & stem
          addBox(faces, chX, -112, chZ, 54, 6, 54, {
            top: "#2C2C32",
            front: "#1C1C20",
            side: "#141416",
          });
          addBox(faces, chX, -82, chZ, 10, 54, 10, {
            top: "#3A3A42",
            front: "#26262B",
            side: "#1A1A1E",
          });
          // Seat cushion
          addBox(faces, chX, -50, chZ, 68, 10, 62, {
            top: "#26262C",
            front: "#1B1B20",
            side: "#141417",
            stroke: "rgba(250,248,244,0.12)",
          });
          // Backrest + warm orange lumbar bar
          addBox(faces, chX, -8, chZ + 28, 60, 74, 10, {
            top: "#2E2E35",
            front: "#1F1F24",
            side: "#16161A",
            stroke: "rgba(250,248,244,0.14)",
          });
          addBox(faces, chX, -22, chZ + 22, 46, 5, 3, {
            top: "#F28621",
            front: "#D96B18",
            side: "#B45309",
          });
        }

        // 3. Studio Monitor (rises onto desk)
        if (monitorT > 0.02) {
          const monY = (1 - monitorT) * 130;
          // Stand base & neck
          addBox(faces, -10, -2 + monY, -36, 46, 4, 30, {
            top: "#52525B",
            front: "#3F3F46",
            side: "#27272A",
          });
          addBox(faces, -10, 24 + monY, -42, 10, 48, 8, {
            top: "#3F3F46",
            front: "#27272A",
            side: "#18181B",
          });
          // Monitor chassis
          addBox(faces, -10, 62 + monY, -34, 148, 80, 8, {
            top: "#27272A",
            front: "#141416",
            side: "#1E1E22",
            stroke: "rgba(250,248,244,0.22)",
          });
        }

        // 4. Aluminum Laptop (slides onto right side of desk)
        if (laptopT > 0.02) {
          const lapX = 94 + (1 - laptopT) * 90;
          const lapY = (1 - laptopT) * 80;
          // Base
          addBox(faces, lapX, -1 + lapY, 8, 62, 3, 44, {
            top: "#D4D4D8",
            front: "#A1A1AA",
            side: "#71717A",
          });
          // Lid/Screen
          addBox(faces, lapX, 20 + lapY, -14, 62, 40, 3, {
            top: "#27272A",
            front: "#18181B",
            side: "#3F3F46",
            stroke: "rgba(250,248,244,0.2)",
          });
        }

        // 5. Mechanical Keyboard & Mouse
        if (kbT > 0.02) {
          const kbY = (1 - kbT) * 65;
          addBox(faces, -14, -1 + kbY, 22, 76, 4, 24, {
            top: "#2E2E35",
            front: "#1C1C21",
            side: "#141416",
            stroke: "rgba(250,248,244,0.16)",
          });
          // Orange Esc key accent
          addBox(faces, -46, 2 + kbY, 14, 6, 2, 6, {
            top: "#F28621",
            front: "#D96B18",
            side: "#B45309",
          });
          // Mouse
          addBox(faces, 40, -1 + kbY, 24, 14, 4, 20, {
            top: "#2E2E35",
            front: "#1C1C21",
            side: "#141416",
          });
        }

        // 6. Minimalist Desk Lamp (left corner)
        if (lampT > 0.02) {
          const lmpY = (1 - lampT) * 100;
          addBox(faces, -112, -1 + lmpY, -34, 24, 4, 24, {
            top: "#27272A",
            front: "#18181B",
            side: "#141416",
          });
          addBox(faces, -116, 36 + lmpY, -36, 5, 70, 5, {
            top: "#3F3F46",
            front: "#27272A",
            side: "#18181B",
          });
          addBox(faces, -100, 72 + lmpY, -30, 34, 4, 12, {
            top: "#3F3F46",
            front: "#F28621",
            side: "#27272A",
          });
        }

        // Project & Depth-Sort Faces (Painter's Algorithm)
        const projected = faces.map((f) => {
          const pts2d = f.points.map((pt) =>
            projectPoint(pt, yaw, pitch, fov, camDist, stageCx, stageCy)
          );
          const avgZ = pts2d.reduce((acc, q) => acc + q.z, 0) / pts2d.length;
          return { pts2d, color: f.color, stroke: f.stroke, avgZ };
        });

        projected.sort((a, b) => b.avgZ - a.avgZ);

        for (const face of projected) {
          ctx.beginPath();
          ctx.moveTo(face.pts2d[0].x, face.pts2d[0].y);
          for (let i = 1; i < face.pts2d.length; i++) {
            ctx.lineTo(face.pts2d[i].x, face.pts2d[i].y);
          }
          ctx.closePath();
          ctx.fillStyle = face.color;
          ctx.fill();
          if (face.stroke) {
            ctx.strokeStyle = face.stroke;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Glowing UI telemetry lines projected onto the Monitor screen once assembled
        if (monitorT > 0.75) {
          const monY = (1 - monitorT) * 130;
          const alpha = clamp01((monitorT - 0.75) / 0.25);
          const pulse = 0.7 + 0.3 * Math.sin(timeMs * 0.003);
          const s1 = projectPoint({ x: -72, y: 82 + monY, z: -29 }, yaw, pitch, fov, camDist, stageCx, stageCy);
          const s2 = projectPoint({ x: -24, y: 82 + monY, z: -29 }, yaw, pitch, fov, camDist, stageCx, stageCy);
          const s3 = projectPoint({ x: -72, y: 66 + monY, z: -29 }, yaw, pitch, fov, camDist, stageCx, stageCy);
          const s4 = projectPoint({ x: 34, y: 66 + monY, z: -29 }, yaw, pitch, fov, camDist, stageCx, stageCy);
          const s5 = projectPoint({ x: -72, y: 52 + monY, z: -29 }, yaw, pitch, fov, camDist, stageCx, stageCy);
          const s6 = projectPoint({ x: 10, y: 52 + monY, z: -29 }, yaw, pitch, fov, camDist, stageCx, stageCy);

          ctx.lineCap = "round";
          ctx.lineWidth = 3;
          ctx.strokeStyle = `rgba(242, 134, 33, ${alpha * pulse})`;
          ctx.beginPath();
          ctx.moveTo(s1.x, s1.y);
          ctx.lineTo(s2.x, s2.y);
          ctx.stroke();

          ctx.lineWidth = 2;
          ctx.strokeStyle = `rgba(250, 248, 244, ${0.45 * alpha})`;
          ctx.beginPath();
          ctx.moveTo(s3.x, s3.y);
          ctx.lineTo(s4.x, s4.y);
          ctx.moveTo(s5.x, s5.y);
          ctx.lineTo(s6.x, s6.y);
          ctx.stroke();
        }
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
