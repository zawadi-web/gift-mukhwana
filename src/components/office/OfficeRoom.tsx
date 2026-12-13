"use client";

import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { ROOM_DIMENSIONS } from "./sceneConstants";
import {
  createDaylightFacadeTexture,
  createDaylightSkyTexture,
  createLimePlasterTexture,
  createOakFloorTextures,
} from "./proceduralTextures";

interface BuildingSpec {
  x: number;
  z: number;
  w: number;
  h: number;
  d: number;
  style: "glass" | "limestone" | "stepped";
}

// Bright modern cityscape visible through the LEFT floor-to-ceiling windows (x < -5)
const CITY_BUILDINGS: BuildingSpec[] = [
  { x: -10.5, z: -7.5, w: 3.4, h: 15.0, d: 3.2, style: "glass" },
  { x: -12.0, z: -3.2, w: 2.9, h: 11.8, d: 2.8, style: "limestone" },
  { x: -11.5, z: 0.6, w: 3.2, h: 13.5, d: 3.0, style: "stepped" },
  { x: -10.0, z: 4.5, w: 3.6, h: 16.5, d: 3.4, style: "glass" },
  { x: -15.5, z: -10.0, w: 3.8, h: 17.5, d: 3.5, style: "limestone" },
  { x: -16.5, z: -5.4, w: 3.5, h: 19.0, d: 3.4, style: "glass" },
  { x: -15.0, z: -1.4, w: 3.2, h: 14.2, d: 3.1, style: "stepped" },
  { x: -16.0, z: 3.2, w: 3.8, h: 18.0, d: 3.5, style: "limestone" },
  // Distant atmospheric skyline tier
  { x: -24.0, z: -12.0, w: 4.6, h: 24.0, d: 4.4, style: "glass" },
  { x: -25.5, z: -6.5, w: 4.4, h: 26.5, d: 4.2, style: "stepped" },
  { x: -23.5, z: -0.5, w: 4.2, h: 21.0, d: 4.0, style: "limestone" },
  { x: -25.0, z: 5.5, w: 4.5, h: 23.5, d: 4.2, style: "glass" },
];

export const OfficeRoom: React.FC = () => {
  const { width, height, depth, windowX, backWallZ } = ROOM_DIMENSIONS;

  const { floorMap, floorRoughMap, facadeTex, skyTex, plasterTex } = useMemo(() => {
    const floor = createOakFloorTextures();
    const facade = createDaylightFacadeTexture();
    const sky = createDaylightSkyTexture();
    const plaster = createLimePlasterTexture();
    return {
      floorMap: floor.map,
      floorRoughMap: floor.roughnessMap,
      facadeTex: facade,
      skyTex: sky,
      plasterTex: plaster,
    };
  }, []);

  useEffect(() => {
    return () => {
      floorMap.dispose();
      floorRoughMap.dispose();
      facadeTex.dispose();
      skyTex.dispose();
      plasterTex.dispose();
    };
  }, [floorMap, floorRoughMap, facadeTex, skyTex, plasterTex]);

  const mullionZPositions = [-1.12, 0.25, 1.65, 3.05];

  return (
    <group>
      {/* Bright Daylight Sky & Horizon Haze */}
      <color attach="background" args={["#E5E8EB"]} />
      <fog attach="fog" args={["#E6E8EA", 14, 42]} />

      {/* Sky Backdrop beyond Left Windows */}
      <mesh position={[-34, 8, -2]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[56, 38]} />
        <meshBasicMaterial map={skyTex} fog={false} />
      </mesh>

      {/* ── Natural Daylight Architectural Lighting ── */}
      <hemisphereLight args={["#F2F6FA", "#C8B39A", 1.25]} />

      {/* Warm Natural Sunlight streaming diagonally from the LEFT windows */}
      <directionalLight
        position={[-7.8, 4.6, 1.4]}
        intensity={3.0}
        color="#FFF3E2"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-radius={4}
        shadow-camera-near={1}
        shadow-camera-far={22}
        shadow-camera-left={-4.5}
        shadow-camera-right={4.5}
        shadow-camera-top={4.5}
        shadow-camera-bottom={-4.5}
        shadow-bias={-0.0003}
      />

      {/* Soft interior sky bounce from back-right */}
      <directionalLight
        position={[3.2, 2.8, 3.5]}
        intensity={0.55}
        color="#EAF0F6"
      />

      {/* ── Pale Natural White-Oak Plank Floor ── */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0.4, 0, 1.2]}
        receiveShadow
      >
        <planeGeometry args={[width + 1, depth + 1]} />
        <meshStandardMaterial
          map={floorMap}
          roughnessMap={floorRoughMap}
          roughness={0.52}
          metalness={0.04}
        />
      </mesh>

      {/* ── Warm Lime-Plaster Back Wall (behind desk, catching diagonal sunlight) ── */}
      <mesh position={[0.4, height / 2, backWallZ]} receiveShadow>
        <planeGeometry args={[width + 1, height]} />
        <meshStandardMaterial map={plasterTex} roughness={0.88} />
      </mesh>

      {/* Crisp White Architectural Baseboard on Back Wall */}
      <mesh position={[0.4, 0.055, backWallZ + 0.012]} receiveShadow>
        <boxGeometry args={[width + 1, 0.11, 0.024]} />
        <meshStandardMaterial color="#EFECE6" roughness={0.65} />
      </mesh>

      {/* Right Wall (behind camera/right edge) */}
      <mesh
        position={[3.6, height / 2, 1.2]}
        rotation={[0, -Math.PI / 2, 0]}
        receiveShadow
      >
        <planeGeometry args={[depth + 1, height]} />
        <meshStandardMaterial map={plasterTex} roughness={0.9} />
      </mesh>

      {/* Architectural Ceiling */}
      <mesh position={[0.4, height, 1.2]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[width + 1, depth + 1]} />
        <meshStandardMaterial color="#F3EFE7" roughness={0.85} />
      </mesh>

      {/* ── Floor-to-Ceiling Glass Window Curtain Wall (LEFT: x = -2.45) ── */}
      <group position={[windowX, 0, 1.0]}>
        {/* Clear Architectural Glass */}
        <mesh position={[0, height / 2, 0]} rotation={[0, Math.PI / 2, 0]}>
          <planeGeometry args={[5.4, height]} />
          <meshPhysicalMaterial
            color="#EEF5FA"
            transparent
            opacity={0.08}
            roughness={0.04}
            metalness={0.14}
            ior={1.52}
            clearcoat={1.0}
            clearcoatRoughness={0.05}
            envMapIntensity={1.6}
            side={THREE.DoubleSide}
          />
        </mesh>

        {/* Dark-Bronze Vertical Mullions (cast crisp diagonal window shadows!) */}
        {mullionZPositions.map((mz) => (
          <mesh key={mz} position={[0.02, height / 2, mz - 1.0]} castShadow>
            <boxGeometry args={[0.09, height, 0.062]} />
            <meshStandardMaterial color="#252320" roughness={0.35} metalness={0.75} />
          </mesh>
        ))}

        {/* Bottom Sill & Top Header */}
        <mesh position={[0.02, 0.045, 0]} castShadow>
          <boxGeometry args={[0.11, 0.09, 5.4]} />
          <meshStandardMaterial color="#252320" roughness={0.35} metalness={0.75} />
        </mesh>
        <mesh position={[0.02, height - 0.045, 0]}>
          <boxGeometry args={[0.11, 0.09, 5.4]} />
          <meshStandardMaterial color="#252320" roughness={0.35} metalness={0.75} />
        </mesh>
      </group>

      {/* ── Bright Daylight Cityscape Outside Left Windows ── */}
      <group>
        {CITY_BUILDINGS.map((b, idx) => (
          <group key={idx} position={[b.x, b.h / 2 - 4.2, b.z]}>
            <mesh>
              <boxGeometry args={[b.w, b.h, b.d]} />
              <meshStandardMaterial
                color={
                  b.style === "limestone"
                    ? "#DDD8CF"
                    : b.style === "stepped"
                    ? "#BCCAD6"
                    : "#A6BAC9"
                }
                map={b.style === "limestone" ? undefined : facadeTex}
                roughness={b.style === "limestone" ? 0.72 : 0.24}
                metalness={b.style === "limestone" ? 0.06 : 0.42}
              />
            </mesh>
            {b.style !== "glass" && (
              <mesh position={[0, b.h / 2 + 0.5, 0]}>
                <boxGeometry args={[b.w * 0.66, 1.0, b.d * 0.66]} />
                <meshStandardMaterial
                  color="#D2CDC4"
                  map={b.style === "stepped" ? facadeTex : undefined}
                  roughness={0.5}
                />
              </mesh>
            )}
          </group>
        ))}
      </group>
    </group>
  );
};
