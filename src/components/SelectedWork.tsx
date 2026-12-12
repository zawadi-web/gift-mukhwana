"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SOLUTIONS } from "@/data/portfolioData";
import { ArrowUpRight } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export const SelectedWork: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [failedVideoId, setFailedVideoId] = useState<string | null>(null);

  const activeProject = SOLUTIONS[activeIndex] ?? SOLUTIONS[0];
  const showVideo = Boolean(activeProject.videoUrl) && failedVideoId !== activeProject.id;

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from(".work-selector-row", {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !stageRef.current) return;

    gsap.fromTo(
      stageRef.current,
      { opacity: 0.4, scale: 1.03 },
      { opacity: 1, scale: 1, duration: 0.45, ease: "power2.out" }
    );
  }, [activeIndex]);

  return (
    <section
      ref={sectionRef}
      id="work"
      className="relative bg-[#141416] text-[#FAF8F4] py-24 sm:py-32 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        {/* Editorial Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-12 border-b border-white/15">
          <div>
            <span className="text-xs font-mono uppercase tracking-widest text-[#F28621] font-semibold">
              Selected Work · 01 — 06
            </span>
            <h2 className="text-4xl sm:text-6xl font-bold tracking-tight text-[#FAF8F4] mt-2">
              EVERY SYSTEM BEGINS{" "}
              <span className="font-editorial italic font-normal text-[#FDE6C4]">
                with intent.
              </span>
            </h2>
          </div>
          <span className="text-xs font-mono uppercase tracking-widest text-[#FAF8F4]/50">
            Hover or Select to Inspect
          </span>
        </div>

        {/* Interactive Split Stage (Left: Typographic Index, Right: Live Preview Stage) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-10 items-start">
          {/* Left: Borderless Interactive System Selector */}
          <div className="lg:col-span-6 divide-y divide-white/12">
            {SOLUTIONS.map((project, idx) => {
              const isActive = idx === activeIndex;
              return (
                <div
                  key={project.id}
                  onMouseEnter={() => setActiveIndex(idx)}
                  className="work-selector-row py-5 sm:py-6 transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isActive}
                    className="w-full text-left flex items-baseline justify-between gap-4 group cursor-pointer"
                  >
                    <div className="flex items-baseline gap-4 sm:gap-6">
                      <span
                        className={`text-xs font-mono tracking-widest transition-colors ${
                          isActive ? "text-[#F28621] font-bold" : "text-[#FAF8F4]/40"
                        }`}
                      >
                        {project.number}
                      </span>
                      <span
                        className={`text-2xl sm:text-4xl font-bold tracking-tight uppercase transition-colors ${
                          isActive
                            ? "text-[#FAF8F4]"
                            : "text-[#FAF8F4]/45 group-hover:text-[#FAF8F4]/80"
                        }`}
                      >
                        {project.name}
                      </span>
                    </div>

                    <span
                      className={`text-[11px] font-mono uppercase tracking-widest shrink-0 transition-colors ${
                        isActive ? "text-[#FDE6C4]" : "text-[#FAF8F4]/35"
                      }`}
                    >
                      {project.category}
                    </span>
                  </button>

                  {isActive && (
                    <div className="mt-3 pl-8 sm:pl-10 space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <p className="text-sm text-[#FAF8F4]/75 max-w-md">
                          {project.line}
                        </p>
                        <div className="flex items-center gap-4 shrink-0">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-widest font-semibold text-[#F28621] hover:text-[#FDE6C4] transition-colors"
                            >
                              <span>View Live</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                          {project.mediaUrl && (
                            <a
                              href={project.mediaUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-mono uppercase tracking-widest text-[#FAF8F4]/65 hover:text-[#FDE6C4] transition-colors"
                            >
                              <span>Media Kit</span>
                              <ArrowUpRight className="w-3.5 h-3.5" />
                            </a>
                          )}
                        </div>
                      </div>

                      {/* Inline Mobile Preview (< lg) so tapping a row immediately shows its media */}
                      <div className="lg:hidden relative overflow-hidden rounded-xl aspect-[16/10] bg-[#1E1E22] border border-white/10">
                        {project.videoUrl ? (
                          <video
                            src={project.videoUrl}
                            poster={project.posterUrl}
                            autoPlay
                            loop
                            muted
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div
                            className="w-full h-full bg-cover bg-center"
                            style={{
                              backgroundImage: `url('${
                                project.imageUrl || "/images/studio-detail.jpg"
                              }')`,
                            }}
                          />
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right: Live Sticky Visual Stage (Desktop) */}
          <div className="hidden lg:block lg:col-span-6 lg:sticky lg:top-28">
            <div
              ref={stageRef}
              key={activeProject.id}
              className="relative overflow-hidden rounded-xl aspect-[16/10] bg-[#1E1E22] border border-white/10 shadow-2xl"
            >
              {showVideo ? (
                <video
                  src={activeProject.videoUrl}
                  poster={activeProject.posterUrl}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  onError={() => setFailedVideoId(activeProject.id)}
                  className="w-full h-full object-cover bg-[#141416]"
                />
              ) : (
                <div
                  className="w-full h-full bg-cover bg-center relative"
                  style={{
                    backgroundImage: `url('${
                      activeProject.imageUrl || "/images/hero-studio.jpg"
                    }')`,
                  }}
                >
                  <div className="absolute inset-0 bg-[#141416]/45" />
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#141416]/85 via-transparent to-transparent pointer-events-none" />

              <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 flex items-end justify-between gap-4">
                <div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#F28621] font-semibold">
                    {activeProject.number} · {activeProject.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-editorial italic text-[#FAF8F4] mt-1">
                    {activeProject.name}
                  </h3>
                </div>
                {activeProject.liveUrl && (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#FAF8F4] text-[#141416] hover:bg-[#F28621] hover:text-white text-xs font-mono uppercase tracking-widest font-semibold transition-colors"
                  >
                    <span>Launch</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
