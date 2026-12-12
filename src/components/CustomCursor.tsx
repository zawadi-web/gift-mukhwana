"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";

export const CustomCursor: React.FC = () => {
  const ringRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const ring = ringRef.current;
    const dot = dotRef.current;
    if (!ring || !dot) return;

    const xRing = gsap.quickTo(ring, "x", { duration: 0.25, ease: "power3" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.25, ease: "power3" });
    const xDot = gsap.quickTo(dot, "x", { duration: 0.08, ease: "power3" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.08, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      ring.style.opacity = "1";
      dot.style.opacity = "1";
      xRing(e.clientX - 18);
      yRing(e.clientY - 18);
      xDot(e.clientX - 3);
      yDot(e.clientY - 3);
    };

    const onOver = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest(
        "a, button, input, select, textarea, [data-cursor='hover']"
      );
      if (target) {
        gsap.to(ring, {
          scale: 1.55,
          borderColor: "#F28621",
          duration: 0.2,
        });
      } else {
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(255,255,255,0.35)",
          duration: 0.2,
        });
      }
    };

    const onLeave = () => {
      ring.style.opacity = "0";
      dot.style.opacity = "0";
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseover", onOver, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseover", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className="hidden lg:block fixed top-0 left-0 w-9 h-9 rounded-full border border-white/35 pointer-events-none z-[90] opacity-0 transition-opacity duration-200 mix-blend-difference"
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className="hidden lg:block fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-[#F28621] pointer-events-none z-[90] opacity-0 transition-opacity duration-200"
      />
    </>
  );
};
