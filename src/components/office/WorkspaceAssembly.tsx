"use client";

import React, { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CAMERA_KEYFRAMES, WORKSPACE_COORDS } from "./sceneConstants";
import { createCodeScreenTexture } from "./proceduralTextures";
import {
  CeramicMugModel,
  CurvedUltrawideMonitor,
  ErgonomicChairModel,
  ExecutiveOakTravertineDesk,
  MechanicalKeyboardModel,
  MinimalistDiscLamp,
  PolyHavenModel,
  SilverLaptopModel,
  TexturedDeskMat,
  WirelessMouseModel,
} from "./DetailedModels";

gsap.registerPlugin(ScrollTrigger);

useGLTF.preload("/models/potted_plant_04/potted_plant_04_1k.gltf");

export type InspectMode =
  | "scroll"
  | "desk"
  | "chair"
  | "devices"
  | "assembled";

interface WorkspaceAssemblyProps {
  scrollTriggerRef: React.RefObject<HTMLDivElement | null>;
  inspectMode?: InspectMode;
  onProgress?: (progress: number) => void;
}

const INSPECT_CAMERAS: Record<
  Exclude<InspectMode, "scroll">,
  { pos: [number, number, number]; target: [number, number, number] }
> = {
  desk: { pos: [-0.95, 1.12, 0.95], target: [0.05, 0.56, -0.58] },
  chair: { pos: [-1.18, 0.92, 1.05], target: [-0.36, 0.56, 0.24] },
  devices: { pos: [-0.45, 1.12, 0.35], target: [0.22, 0.92, -0.62] },
  assembled: {
    pos: CAMERA_KEYFRAMES.endPos,
    target: CAMERA_KEYFRAMES.endTarget,
  },
};

export const WorkspaceAssembly: React.FC<WorkspaceAssemblyProps> = ({
  scrollTriggerRef,
  inspectMode = "scroll",
  onProgress,
}) => {
  const { camera } = useThree();
  const lookTargetRef = useRef(
    new THREE.Vector3(...CAMERA_KEYFRAMES.startTarget)
  );
  const pointerRef = useRef({ x: 0, y: 0 });

  const deskRef = useRef<THREE.Group | null>(null);
  const chairRef = useRef<THREE.Group | null>(null);
  const monitorRef = useRef<THREE.Group | null>(null);
  const laptopRef = useRef<THREE.Group | null>(null);
  const matRef = useRef<THREE.Group | null>(null);
  const keyboardRef = useRef<THREE.Group | null>(null);
  const mouseRef = useRef<THREE.Group | null>(null);
  const lampRef = useRef<THREE.Group | null>(null);
  const mugRef = useRef<THREE.Group | null>(null);
  const plantRef = useRef<THREE.Group | null>(null);

  const screenTex = useMemo(() => createCodeScreenTexture(), []);

  useEffect(() => {
    return () => {
      screenTex.dispose();
    };
  }, [screenTex]);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const placeAssembled = () => {
      deskRef.current?.position.set(...WORKSPACE_COORDS.desk);
      deskRef.current?.rotation.set(0, 0, 0);

      chairRef.current?.position.set(...WORKSPACE_COORDS.chair);
      chairRef.current?.rotation.set(0, 0.42, 0);

      monitorRef.current?.position.set(...WORKSPACE_COORDS.monitor);
      monitorRef.current?.rotation.set(0, 0, 0);

      laptopRef.current?.position.set(...WORKSPACE_COORDS.laptop);
      laptopRef.current?.rotation.set(0, -0.48, 0);

      matRef.current?.position.set(...WORKSPACE_COORDS.deskMat);
      keyboardRef.current?.position.set(...WORKSPACE_COORDS.keyboard);
      keyboardRef.current?.rotation.set(0, -0.04, 0);
      mouseRef.current?.position.set(...WORKSPACE_COORDS.mouse);
      mouseRef.current?.rotation.set(0, -0.1, 0);

      lampRef.current?.position.set(...WORKSPACE_COORDS.lamp);
      lampRef.current?.rotation.set(0, 0.72, 0);

      mugRef.current?.position.set(...WORKSPACE_COORDS.mug);
      mugRef.current?.rotation.set(0, -0.55, 0);

      plantRef.current?.position.set(...WORKSPACE_COORDS.plant);
      plantRef.current?.rotation.set(0, 0, 0);
    };

    if (inspectMode !== "scroll") {
      placeAssembled();
      const view = INSPECT_CAMERAS[inspectMode];
      camera.position.set(...view.pos);
      lookTargetRef.current.set(...view.target);
      camera.lookAt(lookTargetRef.current);
      return;
    }

    if (reduced || !scrollTriggerRef.current) {
      camera.position.set(...CAMERA_KEYFRAMES.endPos);
      lookTargetRef.current.set(...CAMERA_KEYFRAMES.endTarget);
      camera.lookAt(lookTargetRef.current);
      placeAssembled();
      return;
    }

    camera.position.set(...CAMERA_KEYFRAMES.startPos);
    lookTargetRef.current.set(...CAMERA_KEYFRAMES.startTarget);
    camera.lookAt(lookTargetRef.current);

    // Off-stage starting positions before scroll assembly
    deskRef.current?.position.set(1.6, 0.08, -0.58);
    deskRef.current?.rotation.set(0, 0.16, 0);

    chairRef.current?.position.set(-1.35, 0.0, 1.55);
    chairRef.current?.rotation.set(0, 0.95, 0);

    monitorRef.current?.position.set(-0.04, 1.38, -1.25);
    monitorRef.current?.rotation.set(-0.14, 0, 0);

    laptopRef.current?.position.set(1.35, 1.05, -0.2);
    laptopRef.current?.rotation.set(0, -1.1, 0);

    matRef.current?.position.set(-0.08, 0.92, 0.12);
    keyboardRef.current?.position.set(-0.14, 0.98, 0.24);
    keyboardRef.current?.rotation.set(0.08, 0.15, 0);
    mouseRef.current?.position.set(0.45, 0.98, 0.22);
    mouseRef.current?.rotation.set(0, 0.35, 0);

    lampRef.current?.position.set(-1.2, 1.1, -0.82);
    lampRef.current?.rotation.set(0, 0.1, 0);

    mugRef.current?.position.set(0.65, 1.02, 0.14);
    mugRef.current?.rotation.set(0, -1.2, 0);

    plantRef.current?.position.set(-1.35, 1.1, -0.95);
    plantRef.current?.rotation.set(0, 0.5, 0);

    const camState = {
      px: CAMERA_KEYFRAMES.startPos[0],
      py: CAMERA_KEYFRAMES.startPos[1],
      pz: CAMERA_KEYFRAMES.startPos[2],
      tx: CAMERA_KEYFRAMES.startTarget[0],
      ty: CAMERA_KEYFRAMES.startTarget[1],
      tz: CAMERA_KEYFRAMES.startTarget[2],
    };

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: scrollTriggerRef.current,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.1,
          onUpdate: (self) => {
            onProgress?.(self.progress);
          },
        },
      });

      // ── Camera Choreography (0% -> 100%) ──
      tl.to(
        camState,
        {
          px: CAMERA_KEYFRAMES.midPos[0],
          py: CAMERA_KEYFRAMES.midPos[1],
          pz: CAMERA_KEYFRAMES.midPos[2],
          tx: CAMERA_KEYFRAMES.midTarget[0],
          ty: CAMERA_KEYFRAMES.midTarget[1],
          tz: CAMERA_KEYFRAMES.midTarget[2],
          duration: 0.45,
          ease: "power1.inOut",
          onUpdate: () => {
            camera.position.set(camState.px, camState.py, camState.pz);
            lookTargetRef.current.set(camState.tx, camState.ty, camState.tz);
          },
        },
        0
      );

      tl.to(
        camState,
        {
          px: CAMERA_KEYFRAMES.endPos[0],
          py: CAMERA_KEYFRAMES.endPos[1],
          pz: CAMERA_KEYFRAMES.endPos[2],
          tx: CAMERA_KEYFRAMES.endTarget[0],
          ty: CAMERA_KEYFRAMES.endTarget[1],
          tz: CAMERA_KEYFRAMES.endTarget[2],
          duration: 0.55,
          ease: "power2.out",
          onUpdate: () => {
            camera.position.set(camState.px, camState.py, camState.pz);
            lookTargetRef.current.set(camState.tx, camState.ty, camState.tz);
          },
        },
        0.45
      );

      // ── 1. Desk (0.06 -> 0.24) ──
      if (deskRef.current) {
        tl.to(
          deskRef.current.position,
          {
            x: WORKSPACE_COORDS.desk[0],
            y: WORKSPACE_COORDS.desk[1],
            z: WORKSPACE_COORDS.desk[2],
            duration: 0.18,
            ease: "power3.out",
          },
          0.06
        );
        tl.to(
          deskRef.current.rotation,
          { y: 0, duration: 0.18, ease: "power3.out" },
          0.06
        );
      }

      // ── 2. Chair (0.18 -> 0.36) ──
      if (chairRef.current) {
        tl.to(
          chairRef.current.position,
          {
            x: WORKSPACE_COORDS.chair[0],
            y: WORKSPACE_COORDS.chair[1],
            z: WORKSPACE_COORDS.chair[2],
            duration: 0.18,
            ease: "power3.out",
          },
          0.18
        );
        tl.to(
          chairRef.current.rotation,
          { y: 0.42, duration: 0.18, ease: "power2.out" },
          0.18
        );
      }

      // ── 3. Ultrawide Monitor (0.30 -> 0.48) ──
      if (monitorRef.current) {
        tl.to(
          monitorRef.current.position,
          {
            x: WORKSPACE_COORDS.monitor[0],
            y: WORKSPACE_COORDS.monitor[1],
            z: WORKSPACE_COORDS.monitor[2],
            duration: 0.18,
            ease: "power3.out",
          },
          0.3
        );
        tl.to(
          monitorRef.current.rotation,
          { x: 0, duration: 0.18, ease: "power3.out" },
          0.3
        );
      }

      // ── 4. Silver Laptop (0.42 -> 0.58) ──
      if (laptopRef.current) {
        tl.to(
          laptopRef.current.position,
          {
            x: WORKSPACE_COORDS.laptop[0],
            y: WORKSPACE_COORDS.laptop[1],
            z: WORKSPACE_COORDS.laptop[2],
            duration: 0.16,
            ease: "power3.out",
          },
          0.42
        );
        tl.to(
          laptopRef.current.rotation,
          { y: -0.48, duration: 0.16, ease: "power3.out" },
          0.42
        );
      }

      // ── 5. Desk Mat, Keyboard & Mouse (0.54 -> 0.70) ──
      if (matRef.current) {
        tl.to(
          matRef.current.position,
          {
            x: WORKSPACE_COORDS.deskMat[0],
            y: WORKSPACE_COORDS.deskMat[1],
            z: WORKSPACE_COORDS.deskMat[2],
            duration: 0.12,
            ease: "power2.out",
          },
          0.54
        );
      }
      if (keyboardRef.current) {
        tl.to(
          keyboardRef.current.position,
          {
            x: WORKSPACE_COORDS.keyboard[0],
            y: WORKSPACE_COORDS.keyboard[1],
            z: WORKSPACE_COORDS.keyboard[2],
            duration: 0.14,
            ease: "power3.out",
          },
          0.56
        );
        tl.to(
          keyboardRef.current.rotation,
          { x: 0, y: -0.04, duration: 0.14, ease: "power3.out" },
          0.56
        );
      }
      if (mouseRef.current) {
        tl.to(
          mouseRef.current.position,
          {
            x: WORKSPACE_COORDS.mouse[0],
            y: WORKSPACE_COORDS.mouse[1],
            z: WORKSPACE_COORDS.mouse[2],
            duration: 0.14,
            ease: "power3.out",
          },
          0.58
        );
        tl.to(
          mouseRef.current.rotation,
          { y: -0.1, duration: 0.14, ease: "power3.out" },
          0.58
        );
      }

      // ── 6. Slim Matte-Black Desk Lamp (0.68 -> 0.82) ──
      if (lampRef.current) {
        tl.to(
          lampRef.current.position,
          {
            x: WORKSPACE_COORDS.lamp[0],
            y: WORKSPACE_COORDS.lamp[1],
            z: WORKSPACE_COORDS.lamp[2],
            duration: 0.14,
            ease: "power3.out",
          },
          0.68
        );
        tl.to(
          lampRef.current.rotation,
          { y: 0.72, duration: 0.14, ease: "power3.out" },
          0.68
        );
      }

      // ── 7. Ceramic Mug & Potted Plant (0.78 -> 0.92) ──
      if (mugRef.current) {
        tl.to(
          mugRef.current.position,
          {
            x: WORKSPACE_COORDS.mug[0],
            y: WORKSPACE_COORDS.mug[1],
            z: WORKSPACE_COORDS.mug[2],
            duration: 0.14,
            ease: "power3.out",
          },
          0.78
        );
        tl.to(
          mugRef.current.rotation,
          { y: -0.55, duration: 0.14, ease: "power3.out" },
          0.78
        );
      }
      if (plantRef.current) {
        tl.to(
          plantRef.current.position,
          {
            x: WORKSPACE_COORDS.plant[0],
            y: WORKSPACE_COORDS.plant[1],
            z: WORKSPACE_COORDS.plant[2],
            duration: 0.14,
            ease: "power3.out",
          },
          0.8
        );
        tl.to(
          plantRef.current.rotation,
          { y: 0, duration: 0.14, ease: "power3.out" },
          0.8
        );
      }
    }, scrollTriggerRef);

    const handlePointerMove = (e: PointerEvent) => {
      pointerRef.current.x = (e.clientX / window.innerWidth - 0.5) * 0.05;
      pointerRef.current.y = (e.clientY / window.innerHeight - 0.5) * 0.025;
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      ctx.revert();
    };
  }, [camera, scrollTriggerRef, inspectMode, onProgress]);

  useFrame(() => {
    const px = inspectMode === "scroll" ? pointerRef.current.x : 0;
    const py = inspectMode === "scroll" ? pointerRef.current.y : 0;
    camera.lookAt(
      lookTargetRef.current.x + px,
      lookTargetRef.current.y - py,
      lookTargetRef.current.z
    );
  });

  return (
    <group>
      {/* 1. Light Natural Oak + Honed Travertine Executive Desk */}
      <group ref={deskRef}>
        <ExecutiveOakTravertineDesk />
      </group>

      {/* 2. Aeron-Style Black Ergonomic Mesh Chair */}
      <group ref={chairRef}>
        <ErgonomicChairModel />
      </group>

      {/* 3. 34" Curved Ultrawide Monitor on Rear Clamp Arm */}
      <group ref={monitorRef}>
        <CurvedUltrawideMonitor screenTex={screenTex} />
      </group>

      {/* 4. Silver Brushed-Aluminum Laptop */}
      <group ref={laptopRef}>
        <SilverLaptopModel screenTex={screenTex} />
      </group>

      {/* 5. Charcoal Wool-Felt Desk Mat, 75% Keyboard & Mouse */}
      <group ref={matRef}>
        <TexturedDeskMat />
      </group>
      <group ref={keyboardRef}>
        <MechanicalKeyboardModel />
      </group>
      <group ref={mouseRef}>
        <WirelessMouseModel />
      </group>

      {/* 6. Slim Matte-Black Articulated Disc Desk Lamp */}
      <group ref={lampRef}>
        <MinimalistDiscLamp />
      </group>

      {/* 7. Speckled Ceramic Mug & Poly Haven CC0 Potted Plant */}
      <group ref={mugRef}>
        <CeramicMugModel />
      </group>
      <group ref={plantRef}>
        <PolyHavenModel
          url="/models/potted_plant_04/potted_plant_04_1k.gltf"
          scale={1.05}
          position={[0, -0.001, 0]}
        />
      </group>
    </group>
  );
};
