"use client";

import React, { Component, Suspense, useRef, useState } from "react";
import * as THREE from "three";
import { Canvas } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer } from "@react-three/drei";
import { OfficeRoom } from "./OfficeRoom";
import { WorkspaceAssembly, type InspectMode } from "./WorkspaceAssembly";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex items-center justify-center bg-[#E9E4D8] text-[#141416] p-8 text-center">
          <div className="max-w-md space-y-2">
            <div className="text-xs font-mono uppercase tracking-widest text-[#D96B18]">
              WebGL Unavailable
            </div>
            <p className="text-sm text-[#141416]/75">
              Your browser could not initialize the 3D architectural studio view.
            </p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

const INSPECT_OPTIONS: { id: InspectMode; label: string }[] = [
  { id: "scroll", label: "Scroll Assembly" },
  { id: "desk", label: "Desk" },
  { id: "chair", label: "Chair" },
  { id: "devices", label: "Monitor & Laptop" },
  { id: "assembled", label: "Full Workspace" },
];

export const OfficeExperience: React.FC<{ showInspectBar?: boolean }> = ({
  showInspectBar = true,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);
  const [inspectMode, setInspectMode] = useState<InspectMode>("scroll");

  return (
    <section
      ref={scrollContainerRef}
      aria-label="3D Modern Office Architectural Walkthrough"
      className={`relative w-full bg-[#DDE4EA] ${
        inspectMode === "scroll" ? "h-[380vh]" : "h-screen"
      }`}
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <CanvasErrorBoundary>
          <Suspense
            fallback={
              <div className="w-full h-full flex items-center justify-center bg-[#E9E4D8] text-[#141416]">
                <span className="text-xs font-mono uppercase tracking-widest">
                  Loading Architectural Studio...
                </span>
              </div>
            }
          >
            <Canvas
              shadows
              dpr={[1, 1.5]}
              camera={{ fov: 46, near: 0.1, far: 75 }}
              gl={{
                antialias: true,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.08,
              }}
              className="w-full h-full"
            >
              {/* Offline Studio Softbox IBL for realistic PBR reflections */}
              <Environment resolution={256} frames={1}>
                <Lightformer
                  form="rect"
                  intensity={2.2}
                  color="#FFF6E8"
                  position={[0, 4, -4]}
                  scale={[10, 4, 1]}
                  target={[0, 0, 0]}
                />
                <Lightformer
                  form="rect"
                  intensity={1.1}
                  color="#DCEAF7"
                  position={[-5, 2, 2]}
                  scale={[6, 4, 1]}
                  target={[0, 0, 0]}
                />
                <Lightformer
                  form="rect"
                  intensity={0.9}
                  color="#FFE7C7"
                  position={[5, 2, 1]}
                  scale={[5, 3, 1]}
                  target={[0, 0, 0]}
                />
              </Environment>

              <OfficeRoom />
              <WorkspaceAssembly
                scrollTriggerRef={scrollContainerRef}
                inspectMode={inspectMode}
                onProgress={setProgress}
              />
              {/* Soft contact occlusion on oak floor & desktop */}
              <ContactShadows
                position={[0, 0.002, 0]}
                opacity={0.35}
                scale={6}
                blur={2.2}
                far={1.5}
                frames={1}
              />
              <ContactShadows
                position={[0, 0.7505, -0.58]}
                opacity={0.32}
                scale={3}
                blur={1.8}
                far={0.6}
                frames={1}
              />
            </Canvas>
          </Suspense>
        </CanvasErrorBoundary>

        {/* Visual Acceptance Inspection Bar */}
        {showInspectBar && (
          <div className="absolute top-5 left-5 z-20 flex flex-wrap gap-1.5 bg-[#FAF8F4]/85 backdrop-blur-md p-1.5 rounded-full border border-[#141416]/12 shadow-sm">
            {INSPECT_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setInspectMode(opt.id)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider transition-colors cursor-pointer ${
                  inspectMode === opt.id
                    ? "bg-[#141416] text-[#FAF8F4] font-semibold"
                    : "text-[#141416]/70 hover:text-[#141416]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        {/* Minimal Stage C+ Telemetry HUD */}
        <div className="pointer-events-none absolute bottom-6 left-6 right-6 flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#141416]/80 bg-[#FAF8F4]/75 backdrop-blur-sm px-4 py-2 rounded-full border border-[#141416]/10">
          <span>
            Stage C+ · {inspectMode === "scroll" ? "Scroll Assembly" : `Inspect: ${inspectMode}`}
          </span>
          <span>Progress: {Math.round(progress * 100)}%</span>
        </div>
      </div>
    </section>
  );
};
