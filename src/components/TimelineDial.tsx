"use client";

import React, { useState } from "react";

interface Milestone {
  year: string;
  role: string;
  title: string;
  summary: string;
}

const MILESTONES: Milestone[] = [
  {
    year: "2023",
    role: "Foundation · Nairobi",
    title: "Full-Stack & Commercial Systems",
    summary:
      "Architected responsive web platforms and local business automation tools with Next.js and PostgreSQL.",
  },
  {
    year: "2024",
    role: "Offline & Retail",
    title: "Genesis Minimart POS & M-Pesa",
    summary:
      "Engineered sub-15ms offline-first retail checkout with IndexedDB sync and automated M-Pesa reconciliation.",
  },
  {
    year: "2025",
    role: "AI & Privacy Products",
    title: "Bloom & RADA AI (Ava)",
    summary:
      "Shipped privacy-first health intelligence and 24/7 bilingual WhatsApp AI assistants for East African teams.",
  },
  {
    year: "2026",
    role: "Spatial Engineering",
    title: "Gift Mukhwana Technology Group",
    summary:
      "Combining Lenis + GSAP spatial choreography with production AI and fintech infrastructure.",
  },
];

export const TimelineDial: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(3);
  const active = MILESTONES[activeIdx] ?? MILESTONES[3];

  // Dial rotation angle across 4 stops (-60deg to +60deg)
  const dialAngle = -60 + activeIdx * 40;

  return (
    <section
      id="timeline"
      className="relative bg-[#FAF8F4] text-[#141416] py-20 sm:py-28 border-t border-[#141416]/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Radial Year Dial */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-full border border-[#141416]/15 flex items-center justify-center bg-[#F6F3EC]">
            {/* Rotating indicator needle */}
            <div
              className="absolute inset-4 rounded-full border border-dashed border-[#141416]/20 transition-transform duration-500 ease-out"
              style={{ transform: `rotate(${dialAngle}deg)` }}
            >
              <span className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#D96B18] shadow-sm" />
            </div>

            <div className="text-center z-10">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#141416]/55">
                Milestone
              </div>
              <div className="text-5xl sm:text-6xl font-bold tracking-tighter text-[#141416]">
                {active.year}
              </div>
            </div>
          </div>

          {/* Year Selector Pills */}
          <div className="flex items-center gap-2 mt-6">
            {MILESTONES.map((m, idx) => (
              <button
                key={m.year}
                type="button"
                onClick={() => setActiveIdx(idx)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                  idx === activeIdx
                    ? "bg-[#141416] text-[#FAF8F4] font-semibold"
                    : "bg-[#EAE5D9] text-[#141416]/70 hover:text-[#141416]"
                }`}
              >
                {m.year}
              </button>
            ))}
          </div>
        </div>

        {/* Right: Active Milestone Details */}
        <div className="lg:col-span-7 space-y-4">
          <span className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold">
            {active.role}
          </span>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141416]">
            {active.title}
          </h2>
          <p className="text-base sm:text-lg text-[#141416]/75 max-w-xl leading-relaxed">
            {active.summary}
          </p>
        </div>
      </div>
    </section>
  );
};
