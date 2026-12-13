import * as THREE from "three";

/**
 * Refined natural honey-oak plank floor texture (1024x1024, staggered lengths, subtle grain)
 */
export function createOakFloorTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const colorCanvas = document.createElement("canvas");
  colorCanvas.width = size;
  colorCanvas.height = size;
  const ctx = colorCanvas.getContext("2d")!;

  const roughCanvas = document.createElement("canvas");
  roughCanvas.width = size;
  roughCanvas.height = size;
  const rCtx = roughCanvas.getContext("2d")!;

  ctx.fillStyle = "#B58E68";
  ctx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#8C8C8C";
  rCtx.fillRect(0, 0, size, size);

  const plankRows = 12;
  const plankH = size / plankRows;

  for (let row = 0; row < plankRows; row++) {
    const y = row * plankH;
    const stagger = ((row * 37) % 10) / 10;
    const cols = 3;
    const plankW = size / cols;

    for (let col = -1; col <= cols; col++) {
      const x = col * plankW + stagger * plankW;
      const hash = Math.sin((row + 1) * 19.3 + (col + 3) * 41.7) * 43758.5;
      const frac = hash - Math.floor(hash);
      const toneShift = (frac - 0.5) * 22;

      const r = Math.round(212 + toneShift * 0.7);
      const g = Math.round(191 + toneShift * 0.6);
      const b = Math.round(162 + toneShift * 0.5);

      ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(x, y, plankW, plankH);

      // Soft longitudinal wood grain
      for (let gLine = 0; gLine < 10; gLine++) {
        const gy = y + (gLine + 0.5) * (plankH / 10);
        const alpha = 0.05 + ((gLine * 7 + row) % 5) * 0.015;
        ctx.strokeStyle = `rgba(92, 62, 36, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, gy);
        ctx.bezierCurveTo(
          x + plankW * 0.35,
          gy + (gLine % 2 === 0 ? 1.5 : -1.5),
          x + plankW * 0.7,
          gy + (gLine % 2 === 0 ? -1.5 : 1.5),
          x + plankW,
          gy
        );
        ctx.stroke();
      }

      // Per-plank satin roughness variation (0.44 - 0.62)
      const roughVal = Math.round(112 + frac * 46);
      rCtx.fillStyle = `rgb(${roughVal}, ${roughVal}, ${roughVal})`;
      rCtx.fillRect(x, y, plankW, plankH);

      // Subtle micro-bevel seam
      ctx.strokeStyle = "rgba(62, 42, 24, 0.28)";
      ctx.lineWidth = 1.25;
      ctx.strokeRect(x, y, plankW, plankH);

      rCtx.strokeStyle = "#DCDCDC";
      rCtx.lineWidth = 1.5;
      rCtx.strokeRect(x, y, plankW, plankH);
    }
  }

  const map = new THREE.CanvasTexture(colorCanvas);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(2.6, 2.4);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;

  const roughnessMap = new THREE.CanvasTexture(roughCanvas);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;
  roughnessMap.repeat.set(2.6, 2.4);

  return { map, roughnessMap };
}

/**
 * Daylight architectural glass curtain-wall facade texture for modern high-rises
 */
export function createDaylightFacadeTexture(): THREE.CanvasTexture {
  const w = 256;
  const h = 512;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  // Soft sky-reflected glass base
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, "#A9C0D4");
  grad.addColorStop(0.55, "#8DA4B8");
  grad.addColorStop(1, "#7B8B99");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  const cols = 8;
  const rows = 22;
  const cellW = w / cols;
  const cellH = h / rows;

  for (let r = 0; r < rows; r++) {
    // Spandrel floor slab band
    ctx.fillStyle = "rgba(218, 214, 206, 0.45)";
    ctx.fillRect(0, r * cellH, w, 4);

    for (let c = 0; c < cols; c++) {
      const hash = Math.sin(r * 17.13 + c * 53.7) * 43758.54;
      const frac = hash - Math.floor(hash);

      // Subtle sky/sunlight reflection variation per glass bay
      ctx.fillStyle =
        frac > 0.65
          ? "rgba(255, 246, 232, 0.24)"
          : frac > 0.3
          ? "rgba(185, 210, 230, 0.16)"
          : "rgba(55, 70, 86, 0.14)";
      ctx.fillRect(c * cellW + 2, r * cellH + 4, cellW - 4, cellH - 5);

      // Vertical mullion
      ctx.fillStyle = "rgba(42, 48, 56, 0.38)";
      ctx.fillRect(c * cellW, r * cellH, 2, cellH);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Daylight sky gradient backdrop (pale cerulean zenith -> warm sunlit horizon)
 */
export function createDaylightSkyTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 32;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#9BBBD6");
  grad.addColorStop(0.45, "#C9DBE8");
  grad.addColorStop(0.78, "#EDE6DA");
  grad.addColorStop(1, "#F4EAD9");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 32, 512);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Light Natural White-Oak PBR textures (1024x1024) for Executive Desk
 */
export function createLightOakDeskTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  const r = document.createElement("canvas");
  r.width = size;
  r.height = size;
  const rCtx = r.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = size;
  b.height = size;
  const bCtx = b.getContext("2d")!;

  ctx.fillStyle = "#C9A87C";
  ctx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#8C8C8C";
  rCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  const staves = 7;
  const staveH = size / staves;
  for (let s = 0; s < staves; s++) {
    const y0 = s * staveH;
    const shift = ((s * 23) % 14) - 7;
    ctx.fillStyle = `rgb(${202 + shift}, ${168 + Math.round(shift * 0.8)}, ${124 + Math.round(shift * 0.6)})`;
    ctx.fillRect(0, y0, size, staveH);

    for (let g = 0; g < 26; g++) {
      const gy = y0 + ((g + 0.4) / 26) * staveH;
      const dark = g % 3 === 0;
      ctx.strokeStyle = dark ? "rgba(125, 92, 56, 0.16)" : "rgba(232, 206, 170, 0.18)";
      ctx.lineWidth = dark ? 1.4 : 1.0;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(
        size * 0.3,
        gy + Math.sin(g + s) * 4,
        size * 0.7,
        gy - Math.cos(g * 0.7 + s) * 4,
        size,
        gy
      );
      ctx.stroke();

      bCtx.strokeStyle = dark ? "#686868" : "#989898";
      bCtx.lineWidth = 1;
      bCtx.beginPath();
      bCtx.moveTo(0, gy);
      bCtx.lineTo(size, gy);
      bCtx.stroke();
    }

    ctx.strokeStyle = "rgba(110, 82, 50, 0.22)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.lineTo(size, y0);
    ctx.stroke();

    const rv = 128 + ((s * 13) % 26);
    rCtx.fillStyle = `rgb(${rv}, ${rv}, ${rv})`;
    rCtx.fillRect(0, y0, size, staveH);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  return {
    map,
    roughnessMap: new THREE.CanvasTexture(r),
    bumpMap: new THREE.CanvasTexture(b),
  };
}

/**
 * Honed Travertine Stone PBR textures (512x512) for right desk extension
 */
export function createTravertineTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = size;
  b.height = size;
  const bCtx = b.getContext("2d")!;

  ctx.fillStyle = "#D8CCBA";
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#888888";
  bCtx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y += 3) {
    const wave = Math.sin(y * 0.08) * 8;
    ctx.fillStyle =
      y % 9 === 0
        ? "rgba(165, 148, 126, 0.25)"
        : "rgba(236, 228, 214, 0.22)";
    ctx.fillRect(0, y, size, 2);
    if (y % 6 === 0) {
      const px = Math.abs((Math.sin(y * 41.2) * 43758) % 1) * (size - 40);
      ctx.fillStyle = "rgba(130, 114, 94, 0.35)";
      ctx.fillRect(px + wave, y, 14, 2);
      bCtx.fillStyle = "#484848";
      bCtx.fillRect(px + wave, y, 14, 2);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, bumpMap: new THREE.CanvasTexture(b) };
}

/**
 * Warm Lime-Plaster Wall texture (512x512)
 */
export function createLimePlasterTexture(): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#E6DDD0";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 450; i++) {
    const x = Math.abs((Math.sin(i * 19.1) * 43758.5) % 1) * size;
    const y = Math.abs((Math.sin(i * 73.7) * 43758.5) % 1) * size;
    const rad = 24 + (i % 40);
    const grad = ctx.createRadialGradient(x, y, 2, x, y, rad);
    const light = i % 2 === 0;
    grad.addColorStop(
      0,
      light ? "rgba(245, 239, 230, 0.14)" : "rgba(195, 182, 165, 0.11)"
    );
    grad.addColorStop(1, "rgba(230, 221, 208, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 1.5);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Speckled stoneware ceramic mug texture
 */
export function createSpeckledCeramicTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#DFD5C7";
  ctx.fillRect(0, 0, size, size);

  for (let i = 0; i < 900; i++) {
    const x = Math.abs((Math.sin(i * 31.7) * 43758.5) % 1) * size;
    const y = Math.abs((Math.sin(i * 67.3) * 43758.5) % 1) * size;
    ctx.fillStyle = i % 3 === 0 ? "rgba(90, 72, 54, 0.35)" : "rgba(140, 120, 98, 0.25)";
    ctx.fillRect(x, y, 2, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Breathable woven mesh fabric texture + bumpMap + alphaMap (open perforations)
 */
export function createBreathableMeshTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  alphaMap: THREE.CanvasTexture;
} {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = size;
  b.height = size;
  const bCtx = b.getContext("2d")!;

  const a = document.createElement("canvas");
  a.width = size;
  a.height = size;
  const aCtx = a.getContext("2d")!;

  // Dark background = transparent holes in alphaMap
  ctx.fillStyle = "#16171A";
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#303030";
  bCtx.fillRect(0, 0, size, size);
  aCtx.fillStyle = "#2A2A2A";
  aCtx.fillRect(0, 0, size, size);

  const step = 8;
  for (let y = 0; y < size; y += step) {
    const shift = (y / step) % 2 === 0 ? 0 : step / 2;
    for (let x = -step; x < size + step; x += step) {
      // Woven strand ribs (opaque in alphaMap)
      ctx.fillStyle = "#25272D";
      ctx.fillRect(x + shift, y, step - 2, 2.5);
      ctx.fillRect(x + shift, y, 2.5, step - 2);

      bCtx.fillStyle = "#E0E0E0";
      bCtx.fillRect(x + shift, y, step - 2, 2.5);
      bCtx.fillRect(x + shift, y, 2.5, step - 2);

      aCtx.fillStyle = "#FFFFFF";
      aCtx.fillRect(x + shift, y, step - 2, 2.5);
      aCtx.fillRect(x + shift, y, 2.5, step - 2);
    }
  }

  const map = new THREE.CanvasTexture(c);
  map.wrapS = map.wrapT = THREE.RepeatWrapping;
  map.repeat.set(10, 12);
  map.colorSpace = THREE.SRGBColorSpace;

  const bumpMap = new THREE.CanvasTexture(b);
  bumpMap.wrapS = bumpMap.wrapT = THREE.RepeatWrapping;
  bumpMap.repeat.set(10, 12);

  const alphaMap = new THREE.CanvasTexture(a);
  alphaMap.wrapS = alphaMap.wrapT = THREE.RepeatWrapping;
  alphaMap.repeat.set(10, 12);

  return { map, bumpMap, alphaMap };
}

/**
 * Natural Walnut / Warm Oak Executive Desktop PBR textures (1024x1024)
 */
export function createWalnutDeskTextures(): {
  map: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 1024;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  const r = document.createElement("canvas");
  r.width = size;
  r.height = size;
  const rCtx = r.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = size;
  b.height = size;
  const bCtx = b.getContext("2d")!;

  ctx.fillStyle = "#6B472E";
  ctx.fillRect(0, 0, size, size);
  rCtx.fillStyle = "#767676";
  rCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  // Subtle horizontal butcher-block walnut staves
  const staves = 6;
  const staveH = size / staves;
  for (let s = 0; s < staves; s++) {
    const y0 = s * staveH;
    const shift = ((s * 29) % 16) - 8;
    ctx.fillStyle = `rgb(${106 + shift}, ${70 + Math.round(shift * 0.7)}, ${45 + Math.round(shift * 0.5)})`;
    ctx.fillRect(0, y0, size, staveH);

    // Rich flowing walnut grain
    for (let g = 0; g < 28; g++) {
      const gy = y0 + ((g + 0.4) / 28) * staveH;
      const dark = g % 3 === 0;
      ctx.strokeStyle = dark ? "rgba(38, 22, 12, 0.22)" : "rgba(145, 102, 68, 0.14)";
      ctx.lineWidth = dark ? 1.6 : 1.0;
      ctx.beginPath();
      ctx.moveTo(0, gy);
      ctx.bezierCurveTo(
        size * 0.3,
        gy + Math.sin(g + s) * 5,
        size * 0.7,
        gy - Math.cos(g * 0.8 + s) * 5,
        size,
        gy
      );
      ctx.stroke();

      bCtx.strokeStyle = dark ? "#585858" : "#9E9E9E";
      bCtx.lineWidth = 1;
      bCtx.beginPath();
      bCtx.moveTo(0, gy);
      bCtx.lineTo(size, gy);
      bCtx.stroke();
    }

    // Subtle stave seam
    ctx.strokeStyle = "rgba(32, 18, 10, 0.32)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.lineTo(size, y0);
    ctx.stroke();

    const rv = 104 + ((s * 17) % 28);
    rCtx.fillStyle = `rgb(${rv}, ${rv}, ${rv})`;
    rCtx.fillRect(0, y0, size, staveH);
  }

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  map.anisotropy = 4;
  const roughnessMap = new THREE.CanvasTexture(r);
  const bumpMap = new THREE.CanvasTexture(b);

  return { map, roughnessMap, bumpMap };
}

/**
 * Charcoal wool-felt desk mat texture + bump map
 */
export function createWoolFeltTextures(): {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
} {
  const size = 512;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  const b = document.createElement("canvas");
  b.width = size;
  b.height = size;
  const bCtx = b.getContext("2d")!;

  ctx.fillStyle = "#26282D";
  ctx.fillRect(0, 0, size, size);
  bCtx.fillStyle = "#808080";
  bCtx.fillRect(0, 0, size, size);

  // Subtle wool fiber speckles
  for (let i = 0; i < 6000; i++) {
    const x = (Math.sin(i * 12.9898) * 43758.5453) % 1;
    const y = (Math.sin(i * 78.233) * 43758.5453) % 1;
    const px = Math.abs(x) * size;
    const py = Math.abs(y) * size;
    const light = i % 3 === 0;
    ctx.fillStyle = light ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.12)";
    ctx.fillRect(px, py, 2, 1.5);
    bCtx.fillStyle = light ? "#B0B0B0" : "#505050";
    bCtx.fillRect(px, py, 2, 1.5);
  }

  // Perimeter stitched border
  ctx.strokeStyle = "rgba(215, 205, 190, 0.28)";
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 4]);
  ctx.strokeRect(10, 10, size - 20, size - 20);

  const map = new THREE.CanvasTexture(c);
  map.colorSpace = THREE.SRGBColorSpace;
  const bumpMap = new THREE.CanvasTexture(b);
  return { map, bumpMap };
}

/**
 * Brushed aluminum hairline roughness/bump texture
 */
export function createBrushedAluminumTexture(): THREE.CanvasTexture {
  const size = 256;
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d")!;

  ctx.fillStyle = "#707070";
  ctx.fillRect(0, 0, size, size);

  for (let y = 0; y < size; y++) {
    const v = 95 + ((y * 37) % 45);
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/**
 * Crisp dark IDE / architecture dashboard texture for monitor & laptop screens
 */
export function createCodeScreenTexture(): THREE.CanvasTexture {
  const w = 512;
  const h = 256;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d")!;

  ctx.fillStyle = "#0F1218";
  ctx.fillRect(0, 0, w, h);

  // Subtle top bar & sidebar
  ctx.fillStyle = "#171B24";
  ctx.fillRect(0, 0, w, 18);
  ctx.fillRect(0, 18, 74, h - 18);

  // Window dots
  ["#EF4444", "#F59E0B", "#10B981"].forEach((c, i) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(14 + i * 11, 9, 2.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // Sidebar file tree lines
  for (let i = 0; i < 8; i++) {
    ctx.fillStyle = i === 2 ? "rgba(242, 134, 33, 0.7)" : "rgba(255, 255, 255, 0.16)";
    ctx.fillRect(12, 32 + i * 18, 42 + ((i * 13) % 16), 4);
  }

  // Code lines in main editor
  const colors = [
    "rgba(242, 134, 33, 0.85)",
    "rgba(125, 211, 252, 0.75)",
    "rgba(226, 232, 240, 0.65)",
    "rgba(110, 231, 183, 0.75)",
  ];
  for (let row = 0; row < 14; row++) {
    const indent = ((row % 4) * 14) + 92;
    const len1 = 36 + ((row * 29) % 70);
    const len2 = 24 + ((row * 17) % 55);
    ctx.fillStyle = colors[row % colors.length];
    ctx.fillRect(indent, 34 + row * 14, len1, 4);
    ctx.fillStyle = colors[(row + 2) % colors.length];
    ctx.fillRect(indent + len1 + 8, 34 + row * 14, len2, 4);
  }

  // Right preview panel
  ctx.fillStyle = "#141821";
  ctx.fillRect(356, 26, 144, 218);
  ctx.fillStyle = "rgba(242, 134, 33, 0.22)";
  ctx.fillRect(368, 40, 120, 68);
  ctx.fillStyle = "rgba(255, 255, 255, 0.18)";
  ctx.fillRect(368, 122, 95, 6);
  ctx.fillRect(368, 136, 115, 5);
  ctx.fillRect(368, 148, 82, 5);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
