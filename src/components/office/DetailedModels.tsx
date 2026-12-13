"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useGLTF } from "@react-three/drei";
import {
  createBreathableMeshTextures,
  createBrushedAluminumTexture,
  createLightOakDeskTextures,
  createSpeckledCeramicTexture,
  createTravertineTextures,
  createWoolFeltTextures,
} from "./proceduralTextures";

function createRoundedBoxGeometry(
  w: number,
  h: number,
  d: number,
  r = 0.015,
  bevel = 0.008
): THREE.ExtrudeGeometry {
  const hw = w / 2 - r;
  const hd = d / 2 - r;
  const shape = new THREE.Shape();
  shape.moveTo(-hw, -d / 2);
  shape.lineTo(hw, -d / 2);
  shape.quadraticCurveTo(w / 2, -d / 2, w / 2, -hd);
  shape.lineTo(w / 2, hd);
  shape.quadraticCurveTo(w / 2, d / 2, hw, d / 2);
  shape.lineTo(-hw, d / 2);
  shape.quadraticCurveTo(-w / 2, d / 2, -w / 2, hd);
  shape.lineTo(-w / 2, -hd);
  shape.quadraticCurveTo(-w / 2, -d / 2, -hw, -d / 2);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.002, h - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 6,
  });
  geo.rotateX(-Math.PI / 2);
  geo.center();
  return geo;
}

/* ── Poly Haven CC0 GLTF Loader ── */
interface PolyHavenModelProps {
  url: string;
  scale?: number | [number, number, number];
  position?: [number, number, number];
  rotation?: [number, number, number];
}

export const PolyHavenModel: React.FC<PolyHavenModelProps> = ({
  url,
  scale = 1,
  position = [0, 0, 0],
  rotation = [0, 0, 0],
}) => {
  const gltf = useGLTF(url);
  const cloned = useMemo(() => {
    const root = gltf.scene.clone(true);
    root.traverse((obj) => {
      const mesh = obj as THREE.Mesh;
      if (mesh.isMesh) {
        mesh.castShadow = true;
        mesh.receiveShadow = true;
      }
    });
    return root;
  }, [gltf.scene]);

  return (
    <primitive
      object={cloned}
      scale={scale}
      position={position}
      rotation={rotation}
    />
  );
};

/* ── 1. Light Natural Oak + Honed Travertine Executive Desk (top at y = 0.750m) ── */
export const ExecutiveOakTravertineDesk: React.FC = () => {
  const { oakMap, oakRough, oakBump, travMap, travBump } = useMemo(() => {
    const oak = createLightOakDeskTextures();
    const trav = createTravertineTextures();
    return {
      oakMap: oak.map,
      oakRough: oak.roughnessMap,
      oakBump: oak.bumpMap,
      travMap: trav.map,
      travBump: trav.bumpMap,
    };
  }, []);

  const geos = useMemo(() => {
    const oakTop = createRoundedBoxGeometry(1.36, 0.042, 0.9, 0.006, 0.003);
    const travTop = createRoundedBoxGeometry(0.6, 0.042, 0.9, 0.006, 0.003);
    return { oakTop, travTop };
  }, []);

  useEffect(() => {
    return () => {
      oakMap.dispose();
      oakRough.dispose();
      oakBump.dispose();
      travMap.dispose();
      travBump.dispose();
      geos.oakTop.dispose();
      geos.travTop.dispose();
    };
  }, [oakMap, oakRough, oakBump, travMap, travBump, geos]);

  return (
    <group>
      {/* Left Light-Oak Tabletop Section (x: -0.96 .. +0.40) */}
      <mesh
        geometry={geos.oakTop}
        position={[-0.28, 0.729, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={oakMap}
          roughnessMap={oakRough}
          bumpMap={oakBump}
          bumpScale={0.0025}
          roughness={0.48}
          metalness={0.02}
        />
      </mesh>

      {/* Right Honed Travertine Extension (x: +0.40 .. +1.00) */}
      <mesh
        geometry={geos.travTop}
        position={[0.7, 0.729, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial
          map={travMap}
          bumpMap={travBump}
          bumpScale={0.003}
          roughness={0.62}
          metalness={0.02}
        />
      </mesh>

      {/* Left Oak 3-Drawer Pedestal */}
      <group position={[-0.71, 0.354, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.46, 0.708, 0.84]} />
          <meshStandardMaterial
            map={oakMap}
            roughnessMap={oakRough}
            roughness={0.54}
          />
        </mesh>
        {/* 3 Mitered Drawer Fronts with Shadow Reveals */}
        {[0.2, -0.02, -0.24].map((dy, i) => (
          <mesh key={i} position={[0, dy, 0.425]} castShadow receiveShadow>
            <boxGeometry args={[0.43, 0.195, 0.016]} />
            <meshStandardMaterial
              map={oakMap}
              roughnessMap={oakRough}
              roughness={0.5}
            />
          </mesh>
        ))}
      </group>

      {/* Right Architectural Oak Support Slab */}
      <mesh position={[0.74, 0.354, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.06, 0.708, 0.82]} />
        <meshStandardMaterial
          map={oakMap}
          roughnessMap={oakRough}
          roughness={0.54}
        />
      </mesh>

      {/* Recessed Modesty / Structural Apron */}
      <mesh position={[0.05, 0.64, -0.34]} castShadow receiveShadow>
        <boxGeometry args={[1.45, 0.14, 0.03]} />
        <meshStandardMaterial map={oakMap} roughness={0.6} />
      </mesh>
    </group>
  );
};

/* ── 2. Aeron-Style Black Ergonomic Mesh Office Chair ── */
const CASTER_ANGLES = [0, 1, 2, 3, 4].map((i) => (i * Math.PI * 2) / 5);

export const ErgonomicChairModel: React.FC = () => {
  const { meshMap, meshBump, meshAlpha, alumTex } = useMemo(() => {
    const m = createBreathableMeshTextures();
    const a = createBrushedAluminumTexture();
    return {
      meshMap: m.map,
      meshBump: m.bumpMap,
      meshAlpha: m.alphaMap,
      alumTex: a,
    };
  }, []);

  const geos = useMemo(() => {
    const seatGeo = createRoundedBoxGeometry(0.49, 0.062, 0.46, 0.065, 0.016);
    const armPadGeo = createRoundedBoxGeometry(0.078, 0.026, 0.25, 0.022, 0.007);
    const legGeo = createRoundedBoxGeometry(0.31, 0.026, 0.036, 0.012, 0.004);
    const backCurve = new THREE.CylinderGeometry(
      0.34,
      0.31,
      0.52,
      24,
      1,
      true,
      -0.66,
      1.32
    );
    const rTop = 0.345;
    const rBot = 0.315;
    const hHalf = 0.265;
    const aSpan = 0.67;
    const framePts = [
      new THREE.Vector3(Math.sin(-aSpan) * rBot, -hHalf, Math.cos(-aSpan) * rBot),
      new THREE.Vector3(Math.sin(-aSpan) * rTop, hHalf, Math.cos(-aSpan) * rTop),
      new THREE.Vector3(0, hHalf + 0.02, rTop + 0.008),
      new THREE.Vector3(Math.sin(aSpan) * rTop, hHalf, Math.cos(aSpan) * rTop),
      new THREE.Vector3(Math.sin(aSpan) * rBot, -hHalf, Math.cos(aSpan) * rBot),
      new THREE.Vector3(0, -hHalf - 0.012, rBot),
    ];
    const frameCurvePath = new THREE.CatmullRomCurve3(framePts, true, "catmullrom", 0.25);
    const frameTube = new THREE.TubeGeometry(frameCurvePath, 48, 0.015, 10, true);

    // Sculpted Y-Spine Exoskeleton Arms
    const yLeft = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.32, 0.34),
        new THREE.Vector3(-0.04, -0.14, 0.35),
        new THREE.Vector3(-0.14, 0.08, 0.33),
      ]),
      20,
      0.016,
      8,
      false
    );
    const yRight = new THREE.TubeGeometry(
      new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, -0.32, 0.34),
        new THREE.Vector3(0.04, -0.14, 0.35),
        new THREE.Vector3(0.14, 0.08, 0.33),
      ]),
      20,
      0.016,
      8,
      false
    );

    return { seatGeo, armPadGeo, legGeo, backCurve, frameTube, yLeft, yRight };
  }, []);

  useEffect(() => {
    return () => {
      meshMap.dispose();
      meshBump.dispose();
      meshAlpha.dispose();
      alumTex.dispose();
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [meshMap, meshBump, meshAlpha, alumTex, geos]);

  return (
    <group>
      {/* 5-Star Graphite-Aluminum Base + Dual Casters */}
      <group position={[0, 0.055, 0]}>
        {CASTER_ANGLES.map((angle, i) => (
          <group key={i} rotation={[0, angle, 0]}>
            <mesh
              geometry={geos.legGeo}
              position={[0.16, 0.012, 0]}
              rotation={[0, 0, -0.09]}
              castShadow
            >
              <meshStandardMaterial
                color="#26282E"
                roughnessMap={alumTex}
                metalness={0.75}
                roughness={0.32}
              />
            </mesh>
            <group position={[0.305, -0.026, 0]}>
              <mesh castShadow>
                <cylinderGeometry args={[0.014, 0.014, 0.028, 12]} />
                <meshStandardMaterial color="#18191D" metalness={0.6} roughness={0.4} />
              </mesh>
              {[-0.015, 0.015].map((wz, wi) => (
                <mesh
                  key={wi}
                  position={[0, -0.005, wz]}
                  rotation={[Math.PI / 2, 0, 0]}
                  castShadow
                >
                  <cylinderGeometry args={[0.024, 0.024, 0.012, 16]} />
                  <meshStandardMaterial color="#121316" roughness={0.55} />
                </mesh>
              ))}
            </group>
          </group>
        ))}
      </group>

      {/* Pneumatic Cylinder & Tilt Mechanism */}
      <mesh position={[0, 0.245, 0]} castShadow>
        <cylinderGeometry args={[0.024, 0.028, 0.36, 16]} />
        <meshStandardMaterial color="#1A1B1F" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.41, 0]} castShadow>
        <boxGeometry args={[0.19, 0.05, 0.21]} />
        <meshStandardMaterial color="#16171A" metalness={0.65} roughness={0.38} />
      </mesh>

      {/* Contoured Mesh Seat Pan */}
      <mesh geometry={geos.seatGeo} position={[0, 0.458, 0.01]} castShadow receiveShadow>
        <meshStandardMaterial
          map={meshMap}
          bumpMap={meshBump}
          bumpScale={0.004}
          roughness={0.8}
        />
      </mesh>

      {/* Ergonomic Curved Pellicle Mesh Backrest + Y-Spine Exoskeleton */}
      <group position={[0, 0.78, -0.09]} rotation={[0.09, 0, 0]}>
        <mesh geometry={geos.yLeft} castShadow>
          <meshStandardMaterial color="#1D1F24" metalness={0.55} roughness={0.34} />
        </mesh>
        <mesh geometry={geos.yRight} castShadow>
          <meshStandardMaterial color="#1D1F24" metalness={0.55} roughness={0.34} />
        </mesh>
        <mesh geometry={geos.frameTube} castShadow>
          <meshStandardMaterial color="#18191D" roughness={0.36} metalness={0.42} />
        </mesh>
        <mesh geometry={geos.backCurve} castShadow receiveShadow>
          <meshStandardMaterial
            map={meshMap}
            bumpMap={meshBump}
            bumpScale={0.005}
            alphaMap={meshAlpha}
            alphaTest={0.35}
            transparent
            roughness={0.76}
            side={THREE.DoubleSide}
          />
        </mesh>
        {/* PostureFit Lumbar Pad */}
        <mesh position={[0, -0.1, 0.335]} castShadow>
          <boxGeometry args={[0.28, 0.075, 0.02]} />
          <meshStandardMaterial color="#23252B" roughness={0.48} />
        </mesh>
      </group>

      {/* Sculpted Armrests */}
      {[-0.275, 0.275].map((ax, i) => (
        <group key={i} position={[ax, 0.56, 0.01]}>
          <mesh position={[0, -0.06, 0]} castShadow>
            <boxGeometry args={[0.026, 0.16, 0.032]} />
            <meshStandardMaterial color="#23252B" metalness={0.7} roughness={0.32} />
          </mesh>
          <mesh geometry={geos.armPadGeo} position={[0, 0.032, -0.02]} castShadow>
            <meshStandardMaterial color="#1B1C20" roughness={0.58} />
          </mesh>
        </group>
      ))}
    </group>
  );
};

/* ── 3. 34" Curved Ultrawide Monitor on Rear Clamp Arm (matching reference) ── */
export const CurvedUltrawideMonitor: React.FC<{ screenTex: THREE.Texture }> = ({
  screenTex,
}) => {
  const geos = useMemo(() => {
    const clampGeo = createRoundedBoxGeometry(0.075, 0.016, 0.085, 0.01, 0.003);
    const screenGeo = new THREE.CylinderGeometry(
      2.2,
      2.2,
      0.355,
      28,
      1,
      true,
      Math.PI - 0.195,
      0.39
    );
    const backGeo = new THREE.CylinderGeometry(
      2.214,
      2.214,
      0.376,
      28,
      1,
      true,
      Math.PI - 0.2,
      0.4
    );
    return { clampGeo, screenGeo, backGeo };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [geos]);

  return (
    <group>
      {/* Matte-Black Desk Clamp & Articulated Monitor Arm */}
      <mesh geometry={geos.clampGeo} position={[0, 0.008, 0.0]} castShadow receiveShadow>
        <meshStandardMaterial color="#1A1B1F" metalness={0.7} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.09, -0.02]} rotation={[-0.28, 0, 0]} castShadow>
        <boxGeometry args={[0.036, 0.18, 0.032]} />
        <meshStandardMaterial color="#1E2025" metalness={0.72} roughness={0.32} />
      </mesh>
      <mesh position={[0, 0.22, -0.02]} rotation={[0.38, 0, 0]} castShadow>
        <boxGeometry args={[0.032, 0.16, 0.028]} />
        <meshStandardMaterial color="#1E2025" metalness={0.72} roughness={0.32} />
      </mesh>

      {/* Curved 34" Ultrawide Display */}
      <group position={[0, 0.34, 2.24]}>
        <mesh geometry={geos.backGeo} castShadow receiveShadow>
          <meshStandardMaterial
            color="#18191D"
            metalness={0.4}
            roughness={0.36}
            side={THREE.DoubleSide}
          />
        </mesh>
        <mesh geometry={geos.screenGeo}>
          <meshStandardMaterial
            map={screenTex}
            emissiveMap={screenTex}
            emissive="#FFFFFF"
            emissiveIntensity={0.62}
            roughness={0.14}
            metalness={0.12}
            side={THREE.BackSide}
          />
        </mesh>
      </group>
    </group>
  );
};

/* ── 4. Slim Matte-Black Articulated Disc Desk Lamp (matching reference) ── */
export const MinimalistDiscLamp: React.FC = () => {
  return (
    <group>
      {/* Weighted Circular Base */}
      <mesh position={[0, 0.008, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.082, 0.086, 0.016, 24]} />
        <meshStandardMaterial color="#1C1D20" metalness={0.72} roughness={0.34} />
      </mesh>
      {/* Lower Slender Arm */}
      <mesh position={[0, 0.2, -0.025]} rotation={[0.14, 0, 0]} castShadow>
        <cylinderGeometry args={[0.008, 0.009, 0.39, 12]} />
        <meshStandardMaterial color="#1C1D20" metalness={0.75} roughness={0.3} />
      </mesh>
      {/* Pivot Joint */}
      <mesh position={[0, 0.39, -0.05]} rotation={[0, 0, Math.PI / 2]} castShadow>
        <cylinderGeometry args={[0.012, 0.012, 0.022, 12]} />
        <meshStandardMaterial color="#2A2B30" metalness={0.8} roughness={0.28} />
      </mesh>
      {/* Upper Slender Arm */}
      <mesh position={[0, 0.49, 0.05]} rotation={[-0.75, 0, 0]} castShadow>
        <cylinderGeometry args={[0.007, 0.008, 0.27, 12]} />
        <meshStandardMaterial color="#1C1D20" metalness={0.75} roughness={0.3} />
      </mesh>
      {/* Flat Circular Disc LED Head */}
      <group position={[0, 0.585, 0.155]} rotation={[0.18, 0, 0]}>
        <mesh castShadow>
          <cylinderGeometry args={[0.062, 0.062, 0.012, 24]} />
          <meshStandardMaterial color="#1B1C20" metalness={0.72} roughness={0.32} />
        </mesh>
        <mesh position={[0, -0.0065, 0]}>
          <cylinderGeometry args={[0.052, 0.052, 0.002, 24]} />
          <meshStandardMaterial
            color="#FFF6E5"
            emissive="#FFE4B8"
            emissiveIntensity={1.1}
          />
        </mesh>
      </group>
      <pointLight
        position={[0, 0.52, 0.16]}
        intensity={0.7}
        distance={2.0}
        decay={2}
        color="#FFE2B8"
      />
    </group>
  );
};

/* ── 5. Brushed-Aluminum Silver Laptop ── */
export const SilverLaptopModel: React.FC<{ screenTex: THREE.Texture }> = ({
  screenTex,
}) => {
  const alumTex = useMemo(() => createBrushedAluminumTexture(), []);
  const geos = useMemo(() => {
    const baseGeo = createRoundedBoxGeometry(0.335, 0.013, 0.23, 0.012, 0.003);
    const lidGeo = createRoundedBoxGeometry(0.335, 0.007, 0.215, 0.012, 0.002);
    return { baseGeo, lidGeo };
  }, []);

  useEffect(() => {
    return () => {
      alumTex.dispose();
      Object.values(geos).forEach((g) => g.dispose());
    };
  }, [alumTex, geos]);

  return (
    <group>
      <mesh geometry={geos.baseGeo} position={[0, 0.0065, 0]} castShadow receiveShadow>
        <meshStandardMaterial
          color="#C9CDD4"
          roughnessMap={alumTex}
          metalness={0.86}
          roughness={0.26}
        />
      </mesh>
      <mesh position={[0, 0.0135, -0.022]}>
        <boxGeometry args={[0.28, 0.002, 0.105]} />
        <meshStandardMaterial color="#17181C" roughness={0.72} />
      </mesh>
      <mesh position={[0, 0.0135, 0.068]}>
        <boxGeometry args={[0.115, 0.0015, 0.068]} />
        <meshStandardMaterial color="#B5BAC2" metalness={0.35} roughness={0.2} />
      </mesh>
      <group position={[0, 0.012, -0.112]} rotation={[-0.36, 0, 0]}>
        <mesh geometry={geos.lidGeo} position={[0, 0.108, 0]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <meshStandardMaterial
            color="#C9CDD4"
            roughnessMap={alumTex}
            metalness={0.86}
            roughness={0.26}
          />
        </mesh>
        <mesh position={[0, 0.108, 0.004]}>
          <planeGeometry args={[0.318, 0.2]} />
          <meshStandardMaterial color="#0E1014" roughness={0.22} />
        </mesh>
        <mesh position={[0, 0.108, 0.0046]}>
          <planeGeometry args={[0.305, 0.188]} />
          <meshStandardMaterial
            map={screenTex}
            emissiveMap={screenTex}
            emissive="#FFFFFF"
            emissiveIntensity={0.42}
            roughness={0.1}
            metalness={0.18}
          />
        </mesh>
      </group>
    </group>
  );
};

/* ── 6. Stitched Wool-Felt Desk Mat ── */
export const TexturedDeskMat: React.FC = () => {
  const { map, bumpMap } = useMemo(() => createWoolFeltTextures(), []);
  const geo = useMemo(
    () => createRoundedBoxGeometry(0.86, 0.004, 0.39, 0.016, 0.0015),
    []
  );

  useEffect(() => {
    return () => {
      map.dispose();
      bumpMap.dispose();
      geo.dispose();
    };
  }, [map, bumpMap, geo]);

  return (
    <mesh geometry={geo} receiveShadow>
      <meshStandardMaterial
        map={map}
        bumpMap={bumpMap}
        bumpScale={0.002}
        roughness={0.94}
      />
    </mesh>
  );
};

/* ── 7. Dark 75% Mechanical Keyboard (with Orange Esc) & Matte Mouse ── */
export const MechanicalKeyboardModel: React.FC = () => {
  const keyInstRef = useRef<THREE.InstancedMesh | null>(null);
  const caseGeo = useMemo(
    () => createRoundedBoxGeometry(0.325, 0.016, 0.132, 0.008, 0.003),
    []
  );
  const keyGeo = useMemo(
    () => createRoundedBoxGeometry(0.0165, 0.007, 0.0165, 0.002, 0.0015),
    []
  );

  useEffect(() => {
    const inst = keyInstRef.current;
    if (!inst) return;
    const dummy = new THREE.Object3D();
    const color = new THREE.Color();
    let idx = 0;

    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 14; c++) {
        dummy.position.set(
          -0.136 + c * 0.0208,
          0.0195 + (2 - r) * 0.0008,
          -0.044 + r * 0.0215
        );
        dummy.rotation.set(0.06, 0, 0);
        dummy.updateMatrix();
        inst.setMatrixAt(idx, dummy.matrix);

        if (r === 0 && c === 0) color.set("#D96B18"); // Signature Orange Esc
        else color.set("#282A30"); // Dark Charcoal Keycaps (matching photo)

        inst.setColorAt(idx, color);
        idx++;
      }
    }
    inst.instanceMatrix.needsUpdate = true;
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }, []);

  useEffect(() => {
    return () => {
      caseGeo.dispose();
      keyGeo.dispose();
    };
  }, [caseGeo, keyGeo]);

  return (
    <group>
      <mesh geometry={caseGeo} position={[0, 0.008, 0]} rotation={[0.06, 0, 0]} castShadow>
        <meshStandardMaterial color="#181A1F" metalness={0.7} roughness={0.32} />
      </mesh>
      <instancedMesh ref={keyInstRef} args={[keyGeo, undefined, 70]} castShadow>
        <meshStandardMaterial roughness={0.55} />
      </instancedMesh>
    </group>
  );
};

export const WirelessMouseModel: React.FC = () => {
  const geo = useMemo(
    () => createRoundedBoxGeometry(0.062, 0.028, 0.106, 0.026, 0.012),
    []
  );

  useEffect(() => {
    return () => geo.dispose();
  }, [geo]);

  return (
    <group>
      <mesh geometry={geo} position={[0, 0.014, 0]} castShadow receiveShadow>
        <meshStandardMaterial color="#1B1D22" roughness={0.38} metalness={0.18} />
      </mesh>
      <mesh position={[0, 0.027, -0.024]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.006, 0.006, 0.006, 14]} />
        <meshStandardMaterial color="#3A3D45" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
};

/* ── 8. Speckled Stoneware Ceramic Espresso Mug ── */
export const CeramicMugModel: React.FC = () => {
  const ceramicMap = useMemo(() => createSpeckledCeramicTexture(), []);
  const latheGeo = useMemo(() => {
    const pts = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(0.036, 0),
      new THREE.Vector2(0.04, 0.018),
      new THREE.Vector2(0.041, 0.09),
      new THREE.Vector2(0.038, 0.094),
      new THREE.Vector2(0.034, 0.09),
      new THREE.Vector2(0.033, 0.014),
      new THREE.Vector2(0, 0.014),
    ];
    return new THREE.LatheGeometry(pts, 24);
  }, []);

  useEffect(() => {
    return () => {
      ceramicMap.dispose();
      latheGeo.dispose();
    };
  }, [ceramicMap, latheGeo]);

  return (
    <group>
      <mesh geometry={latheGeo} castShadow receiveShadow>
        <meshStandardMaterial map={ceramicMap} roughness={0.42} metalness={0.03} />
      </mesh>
      <mesh position={[0, 0.08, 0]}>
        <cylinderGeometry args={[0.0335, 0.0335, 0.004, 20]} />
        <meshStandardMaterial color="#3E2312" roughness={0.16} />
      </mesh>
      <mesh position={[0.039, 0.05, 0]} rotation={[0, 0, -Math.PI / 2]} castShadow>
        <torusGeometry args={[0.023, 0.0055, 10, 18, Math.PI]} />
        <meshStandardMaterial map={ceramicMap} roughness={0.42} />
      </mesh>
    </group>
  );
};
