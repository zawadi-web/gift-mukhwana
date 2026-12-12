"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowRight } from "lucide-react";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

const RETICLE_RADIUS = 26;
const RETICLE_CIRCUMFERENCE = 2 * Math.PI * RETICLE_RADIUS;

export const Hero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const scrimRef = useRef<HTMLDivElement | null>(null);
  const metaRef = useRef<HTMLDivElement | null>(null);
  const eyebrowRef = useRef<HTMLDivElement | null>(null);
  const line1Ref = useRef<HTMLSpanElement | null>(null);
  const line2Ref = useRef<HTMLSpanElement | null>(null);
  const taglineRef = useRef<HTMLParagraphElement | null>(null);
  const ctasRef = useRef<HTMLDivElement | null>(null);
  const progressCircleRef = useRef<SVGCircleElement | null>(null);

  const [progressPct, setProgressPct] = useState(0);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      mm.add("(min-width: 768px)", () => {
        if (!sectionRef.current || !bgRef.current) return;

        // Initial landing state: clean bright sunlit studio, no words yet
        gsap.set(bgRef.current, { scale: 1.08 });
        gsap.set(scrimRef.current, { opacity: 0 });
        gsap.set(metaRef.current, { opacity: 0, y: -12 });
        gsap.set(eyebrowRef.current, { opacity: 0, y: 20 });
        gsap.set(line1Ref.current, { opacity: 0, y: 48 });
        gsap.set(line2Ref.current, { opacity: 0, y: 48 });
        gsap.set(taglineRef.current, { opacity: 0, y: 24 });
        gsap.set(ctasRef.current, { opacity: 0, y: 24 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "+=160%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            refreshPriority: 1,
            invalidateOnRefresh: true,
            fastScrollEnd: true,
            onUpdate: (self) => {
              const p = self.progress;
              if (progressCircleRef.current) {
                progressCircleRef.current.style.strokeDashoffset = String(
                  RETICLE_CIRCUMFERENCE * (1 - p)
                );
              }
              setProgressPct(Math.round(p * 100));
            },
          },
        });

        // Smooth camera step-inside + sequential word reveal
        tl.to(bgRef.current, { scale: 1, duration: 0.85, ease: "power2.out" }, 0)
          .to(scrimRef.current, { opacity: 1, duration: 0.35, ease: "none" }, 0.08)
          .to(metaRef.current, { opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }, 0.12)
          .to(eyebrowRef.current, { opacity: 1, y: 0, duration: 0.22, ease: "power3.out" }, 0.2)
          .to(line1Ref.current, { opacity: 1, y: 0, duration: 0.26, ease: "power3.out" }, 0.32)
          .to(line2Ref.current, { opacity: 1, y: 0, duration: 0.26, ease: "power3.out" }, 0.48)
          .to(taglineRef.current, { opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }, 0.64)
          .to(ctasRef.current, { opacity: 1, y: 0, duration: 0.24, ease: "power2.out" }, 0.76);
      });
    }, sectionRef);

    return () => {
      mm.revert();
      ctx.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative min-h-[100svh] md:h-screen md:min-h-[600px] flex flex-col justify-between bg-[#E9E4D8] text-[#141416] pt-24 pb-6 sm:pb-10 px-5 sm:px-6 lg:px-12 overflow-hidden"
    >
      {/* Clean Full-bleed Sunlit Developer Studio */}
      <div
        ref={bgRef}
        className="absolute inset-0 bg-cover bg-center will-change-transform"
        style={{ backgroundImage: "url('/images/hero-studio.jpg')" }}
      />

      {/* Focused left-side editorial scrim (fades in as words flow in) */}
      <div
        ref={scrimRef}
        className="absolute inset-0 bg-gradient-to-r from-[#141416]/78 via-[#141416]/32 to-transparent pointer-events-none"
      />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#141416]/55 to-transparent pointer-events-none" />

      {/* Top Meta Bar */}
      <div
        ref={metaRef}
        className="max-w-7xl mx-auto w-full relative z-10 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-xs font-mono uppercase tracking-widest text-[#FAF8F4]/90 pt-1"
      >
        <span>{PERSONAL_INFO.name}</span>
        <span>{PERSONAL_INFO.location}</span>
      </div>

      {/* Main Editorial Introduction + Step-Inside Reticle */}
      <div className="max-w-7xl mx-auto w-full relative z-10 my-auto flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <div
            ref={eyebrowRef}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FAF8F4]/95 text-[#141416] text-[11px] font-mono uppercase tracking-wider mb-4 sm:mb-5 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#D96B18]" />
            <span>Gift Mukhwana · Software Engineer</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[5.25rem] leading-[0.98] tracking-tight text-white drop-shadow-sm">
            <span ref={line1Ref} className="block">
              <span className="inline-block font-bold uppercase tracking-tight">
                From nothing,&nbsp;
              </span>
              <span className="inline-block font-editorial italic font-normal text-[#FDE6C4]">
                a system.
              </span>
            </span>
            <span ref={line2Ref} className="block mt-1">
              <span className="inline-block font-bold uppercase tracking-tight">
                Built to&nbsp;
              </span>
              <span className="inline-block font-editorial italic font-normal text-[#FDE6C4]">
                endure.
              </span>
            </span>
          </h1>

          <p
            ref={taglineRef}
            className="text-sm sm:text-lg text-[#FAF8F4]/95 max-w-lg leading-relaxed mt-4 sm:mt-5 mb-6"
          >
            {PERSONAL_INFO.tagline}
          </p>

          <div ref={ctasRef} className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("work", -40)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#FAF8F4] text-[#141416] hover:bg-[#D96B18] hover:text-white font-semibold text-sm transition-all cursor-pointer shadow-lg"
            >
              <span>Explore Selected Work</span>
              <ArrowDownRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact", -80)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#141416]/75 text-white border border-white/25 hover:bg-[#141416] font-semibold text-sm backdrop-blur-md transition-all cursor-pointer"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Circular Scroll-Progress Reticle */}
        <div className="hidden md:flex items-center gap-3 self-end pb-1">
          <div className="text-right">
            <p className="text-[10px] font-mono uppercase tracking-widest text-[#FAF8F4]/80">
              {progressPct === 0
                ? "Scroll to Explore"
                : progressPct < 95
                ? "Stepping Inside"
                : "Ready"}
            </p>
            <p className="text-xs font-mono font-bold tracking-widest text-[#FDE6C4]">
              {progressPct}%
            </p>
          </div>
          <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-14 h-14 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
              <circle
                cx="32"
                cy="32"
                r={RETICLE_RADIUS}
                fill="none"
                stroke="rgba(250, 248, 244, 0.35)"
                strokeWidth="1.5"
              />
              <circle
                ref={progressCircleRef}
                cx="32"
                cy="32"
                r={RETICLE_RADIUS}
                fill="none"
                stroke="#F28621"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={RETICLE_CIRCUMFERENCE}
                strokeDashoffset={RETICLE_CIRCUMFERENCE}
              />
            </svg>
            <span className="absolute w-1.5 h-1.5 rounded-full bg-[#FAF8F4]" />
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-wrap items-center justify-between gap-2 text-[10px] sm:text-[11px] font-mono uppercase tracking-widest text-[#FAF8F4]/85 border-t border-white/20 pt-4">
        <span className="truncate">BLOOM · RADA AI · GENESIS POS · M-PESA</span>
        <button
          type="button"
          onClick={() => scrollTo("statement", -80)}
          className="hover:text-[#FDE6C4] transition-colors cursor-pointer shrink-0"
        >
          {progressPct < 90 ? "Scroll ↓" : "Continue ↓"}
        </button>
      </div>
    </section>
  );
};
