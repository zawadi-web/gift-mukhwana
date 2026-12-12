"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { RotateCcw } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

interface StackBubble {
  id: string;
  label: string;
  category: string;
  tone: "dark" | "cream" | "accent";
}

const STACK_ITEMS: StackBubble[] = [
  { id: "nextjs", label: "Next.js 16", category: "Frontend", tone: "dark" },
  { id: "ts", label: "TypeScript", category: "Language", tone: "cream" },
  { id: "lenis", label: "Lenis", category: "Scroll", tone: "accent" },
  { id: "gsap", label: "GSAP", category: "Motion", tone: "dark" },
  { id: "react", label: "React 19", category: "UI", tone: "cream" },
  { id: "node", label: "Node.js", category: "Backend", tone: "dark" },
  { id: "pg", label: "PostgreSQL", category: "Database", tone: "cream" },
  { id: "wa", label: "WhatsApp AI", category: "Agents", tone: "accent" },
  { id: "mpesa", label: "M-Pesa STK", category: "Payments", tone: "dark" },
  { id: "idb", label: "IndexedDB", category: "Offline", tone: "cream" },
  { id: "tw", label: "Tailwind", category: "Styling", tone: "cream" },
  { id: "py", label: "Python", category: "Automation", tone: "dark" },
];

export const StackPhysics: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedId, setSelectedId] = useState<string>("nextjs");
  const [dropKey, setDropKey] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stack-pill",
        { y: -120, opacity: 0, rotation: () => gsap.utils.random(-18, 18) },
        {
          y: 0,
          opacity: 1,
          rotation: () => gsap.utils.random(-4, 4),
          duration: 0.85,
          stagger: 0.05,
          ease: "bounce.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 75%",
            once: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [dropKey]);

  const handleBounce = (e: React.MouseEvent<HTMLButtonElement>, id: string) => {
    setSelectedId(id);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    gsap.fromTo(
      e.currentTarget,
      { y: -22, scale: 1.08 },
      { y: 0, scale: 1, duration: 0.55, ease: "bounce.out" }
    );
  };

  const activeItem = STACK_ITEMS.find((item) => item.id === selectedId) ?? STACK_ITEMS[0];

  return (
    <section
      ref={sectionRef}
      id="stack"
      className="relative bg-[#F6F3EC] text-[#141416] py-20 sm:py-28 border-t border-[#141416]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10 border-b border-[#141416]/12">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#D96B18] font-semibold">
              Skills &amp; Tooling
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#141416] mt-2">
              The stack,{" "}
              <span className="font-editorial italic font-normal text-[#141416]/75">
                in your hands.
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-xs font-mono uppercase tracking-widest text-[#141416]/60">
              {activeItem.category} · <strong className="text-[#141416]">{activeItem.label}</strong>
            </span>
            <button
              type="button"
              onClick={() => setDropKey((k) => k + 1)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border border-[#141416]/15 hover:border-[#D96B18] text-xs font-mono uppercase tracking-wider text-[#141416]/80 hover:text-[#D96B18] transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Drop</span>
            </button>
          </div>
        </div>

        {/* Interactive Tactile Pill Arena */}
        <div className="mt-10 rounded-3xl bg-[#FAF8F4] border border-[#141416]/10 p-6 sm:p-10 min-h-[240px] flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          {STACK_ITEMS.map((item) => {
            const isSelected = item.id === selectedId;
            const toneClasses =
              item.tone === "dark"
                ? "bg-[#141416] text-[#FAF8F4] border-[#141416]"
                : item.tone === "accent"
                ? "bg-[#F28621] text-white border-[#F28621]"
                : "bg-[#EAE5D9] text-[#141416] border-[#141416]/15";

            return (
              <button
                key={`${dropKey}-${item.id}`}
                type="button"
                onClick={(e) => handleBounce(e, item.id)}
                className={`stack-pill px-5 sm:px-7 py-3 sm:py-3.5 rounded-full border text-sm sm:text-base font-semibold tracking-tight transition-shadow cursor-pointer select-none ${toneClasses} ${
                  isSelected ? "ring-2 ring-[#D96B18] ring-offset-2 ring-offset-[#FAF8F4] shadow-md" : "hover:shadow-sm"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
