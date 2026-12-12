"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_WORDS =
  "I engineer calm, high-speed software from Nairobi for teams everywhere—combining privacy-first AI, resilient offline tools, and frictionless M-Pesa & Paystack flows into products people enjoy using.".split(
    " "
  );

const MARQUEE_ITEMS = [
  "BLOOM",
  "RADA AI (AVA)",
  "GENESIS MINIMART POS",
  "RADA SOCIAL",
  "EXPRESS RIDE & SAFARI",
  "ESKA METAL WORKS",
];

export const EditorialReveal: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const wordsWrapRef = useRef<HTMLParagraphElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      const words = wordsWrapRef.current?.querySelectorAll(".scrub-word");
      if (words && words.length > 0 && sectionRef.current) {
        gsap.fromTo(
          words,
          { opacity: 0.16 },
          {
            opacity: 1,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: {
              trigger: wordsWrapRef.current,
              start: "top 82%",
              end: "bottom 42%",
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="statement"
      className="relative bg-[#F6F3EC] text-[#141416] pt-24 sm:pt-32 pb-16 overflow-hidden border-t border-[#141416]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center pb-20">
          {/* Left: Scroll-scrubbed Word-by-Word Reveal */}
          <div className="lg:col-span-7 space-y-6">
            <div className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold">
              Practice &amp; Craft
            </div>
            <p
              ref={wordsWrapRef}
              className="text-2xl sm:text-4xl lg:text-[2.65rem] font-medium leading-[1.22] tracking-tight text-[#141416]"
            >
              {STATEMENT_WORDS.map((word, idx) => (
                <span key={idx} className="scrub-word inline-block mr-[0.28em]">
                  {word}
                </span>
              ))}
            </p>
          </div>

          {/* Right: Clean Sunlit Software Studio Frame */}
          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-[#141416]/10 shadow-xl aspect-[4/3] bg-[#E9E4D8]">
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: "url('/images/hero-studio.jpg')" }}
                role="img"
                aria-label="Sunlit software engineering studio workspace"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#141416]/35 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-4 left-4 right-4 px-4 py-2.5 rounded-xl bg-[#FAF8F4]/92 backdrop-blur-md border border-[#141416]/10 flex items-center justify-between text-xs font-mono text-[#141416]">
                <span>NAIROBI · REMOTE WORLDWIDE</span>
                <span className="text-[#D96B18] font-bold">2024 — 2026</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Kinetic Editorial Ticker */}
      <div className="border-y border-[#141416]/12 py-4 bg-[#FAF8F4] overflow-hidden">
        <div className="animate-marquee items-center gap-8 text-xs sm:text-sm font-mono uppercase tracking-[0.2em] text-[#141416]/75">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-[#D96B18]">◆</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};
