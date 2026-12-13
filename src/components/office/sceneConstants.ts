export type Vec3 = [number, number, number];

export const ROOM_DIMENSIONS = {
  width: 6.4,
  height: 3.3,
  depth: 5.6,
  windowX: -2.45,
  backWallZ: -1.15,
  floorY: 0,
} as const;

/**
 * Reference-matched architectural coordinates (in meters, 1 unit = 1m)
 * Desk sits along the sunlit back plaster wall (z = -0.58) with floor-to-ceiling windows on the left (x = -2.45).
 */
export const WORKSPACE_COORDS = {
  desk: [0.05, 0, -0.58] as Vec3,
  deskSurfaceY: 0.75,
  chair: [-0.36, 0, 0.24] as Vec3,
  monitor: [-0.04, 0.75, -0.92] as Vec3,
  laptop: [0.68, 0.75, -0.44] as Vec3,
  deskMat: [-0.08, 0.751, -0.34] as Vec3,
  keyboard: [-0.14, 0.756, -0.36] as Vec3,
  mouse: [0.14, 0.756, -0.31] as Vec3,
  lamp: [-0.58, 0.75, -0.76] as Vec3,
  mug: [0.36, 0.75, -0.22] as Vec3,
  plant: [-0.82, 0.75, -0.82] as Vec3,
} as const;

export const CAMERA_KEYFRAMES = {
  // 0%: Wide establishing shot of empty sunlit corner studio
  startPos: [-1.85, 1.68, 2.35] as Vec3,
  startTarget: [0.15, 0.95, -0.75] as Vec3,

  // 45%: Smooth dolly inward & lateral drift
  midPos: [-1.48, 1.42, 1.65] as Vec3,
  midTarget: [0.12, 0.90, -0.58] as Vec3,

  // 100%: Reference photograph 3/4 diagonal framing (window+skyline left, chair fg-left, desk+monitor+laptop right)
  endPos: [-1.36, 1.24, 1.15] as Vec3,
  endTarget: [0.18, 0.86, -0.56] as Vec3,
} as const;
