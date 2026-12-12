"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface Pillar {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  dark?: boolean;
}

const PILLARS: Pillar[] = [
  {
    number: "01",
    title: "THE ARCHITECTURE",
    subtitle: "Offline-First & Deterministic",
    description:
      "Sub-15ms offline state that runs without a network.",
    image: "/images/genesis-pos.jpg",
  },
  {
    number: "02",
    title: "THE INTERFACE",
    subtitle: "Spatial Motion & Tactile Craft",
    description:
      "Lenis + GSAP scroll choreography—zero static card walls.",
    image: "/images/hero-studio.jpg",
  },
  {
    number: "03",
    title: "THE INFRASTRUCTURE",
    subtitle: "AI Agents & M-Pesa Native",
    description:
      "Bilingual WhatsApp AI and native M-Pesa reconciliation.",
    image: "/images/eska-metal.jpg",
    dark: true,
  },
];

export const ThreeGestures: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      if (!sectionRef.current || !trackRef.current) return;

      const panels = gsap.utils.toArray<HTMLElement>(".gesture-panel");
      if (panels.length < 2) return;

      gsap.to(trackRef.current, {
        xPercent: -100 * (panels.length - 1),
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 0.8,
          anticipatePin: 1,
          refreshPriority: 0,
          invalidateOnRefresh: true,
          fastScrollEnd: true,
          end: () => `+=${window.innerWidth * (panels.length - 1) * 0.85}`,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="pillars"
      className="relative bg-[#F6F3EC] text-[#141416] overflow-hidden border-t border-[#141416]/10"
    >
      {/* Intro Header */}
      <div className="max-w-7xl mx-auto px-6 lg:px-12 pt-16 pb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold">
            Engineering Philosophy
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141416] mt-2">
            THREE PILLARS,{" "}
            <span className="font-editorial italic font-normal text-[#141416]/70">
              one system.
            </span>
          </h2>
        </div>
        <span className="hidden md:inline text-xs font-mono uppercase tracking-widest text-[#141416]/50">
          Scroll Horizontally →
        </span>
        <span className="md:hidden text-xs font-mono uppercase tracking-widest text-[#141416]/50">
          01 — 03
        </span>
      </div>

      {/* Horizontal Pinned Track on md+, Vertical Stack on Mobile */}
      <div
        ref={trackRef}
        className="flex flex-col md:flex-row md:flex-nowrap will-change-transform"
      >
        {PILLARS.map((pillar) => (
          <div
            key={pillar.number}
            className={`gesture-panel w-full md:min-w-full shrink-0 px-5 sm:px-6 lg:px-12 py-8 md:py-14 transition-colors ${
              pillar.dark
                ? "bg-[#141416] text-[#FAF8F4]"
                : "bg-[#F6F3EC] text-[#141416]"
            }`}
          >
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              {/* Left Image */}
              <div className="md:col-span-6">
                <div className="relative overflow-hidden rounded-xl aspect-[16/10] bg-[#141416]/10">
                  <div
                    className="w-full h-full bg-cover bg-center"
                    style={{ backgroundImage: `url('${pillar.image}')` }}
                  />
                  <div
                    className={`absolute inset-0 ${
                      pillar.dark ? "bg-[#141416]/35" : "bg-[#141416]/15"
                    }`}
                  />
                </div>
              </div>

              {/* Right Oversized Outlined Numeral + Editorial Copy */}
              <div className="md:col-span-6 space-y-5">
                <div
                  className="text-5xl sm:text-8xl lg:text-[9rem] font-bold leading-none select-none tracking-tighter"
                  style={{
                    color: "transparent",
                    WebkitTextStroke: pillar.dark
                      ? "1.5px rgba(250, 248, 244, 0.35)"
                      : "1.5px rgba(20, 20, 22, 0.25)",
                  }}
                >
                  {pillar.number}
                </div>

                <div>
                  <p className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold mb-2">
                    {pillar.subtitle}
                  </p>
                  <h3 className="text-2xl sm:text-4xl font-bold tracking-tight">
                    {pillar.title}
                  </h3>
                </div>

                <p
                  className={`text-base sm:text-lg leading-relaxed max-w-md ${
                    pillar.dark ? "text-[#FAF8F4]/75" : "text-[#141416]/70"
                  }`}
                >
                  {pillar.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
