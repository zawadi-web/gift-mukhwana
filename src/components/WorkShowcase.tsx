"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sparkles,
} from "lucide-react";
import { SOLUTIONS, type Project } from "@/data/portfolioData";

gsap.registerPlugin(ScrollTrigger);

function ProjectCardStage({ project, index }: { project: Project; index: number }) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [showSpecs, setShowSpecs] = useState(false);
  const stageRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const slides = project.slides;
  const activeSlide = slides[slideIndex % slides.length] ?? slides[0];
  const isEven = index % 2 === 0;

  useEffect(() => {
    const node = stageRef.current;
    const video = videoRef.current;
    if (!node || !video || activeSlide.type !== "video") return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [activeSlide.src, activeSlide.type]);

  return (
    <article
      className="work-showcase-item grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center py-12 lg:py-16 border-t border-[#141416]/12"
      aria-label={`${project.number} ${project.name}`}
    >
      {/* Info Column */}
      <div
        className={`lg:col-span-5 flex flex-col justify-between space-y-6 ${
          isEven ? "lg:order-1" : "lg:order-2"
        }`}
      >
        <div className="space-y-4">
          <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest">
            <span className="text-[#D96B18] font-bold">{project.number}</span>
            <span className="text-[#141416]/35">/</span>
            <span className="px-2.5 py-1 rounded-full bg-[#141416]/6 text-[#141416]/75 font-medium">
              {project.category}
            </span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#141416] leading-[1.08]">
            {project.name}
          </h2>

          <p className="text-base sm:text-lg text-[#141416]/75 leading-relaxed">
            {project.line}
          </p>
        </div>

        {/* Slide Thumbnails / Selector */}
        {slides.length > 1 && (
          <div className="space-y-2">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#141416]/50">
              Preview Reel ({slideIndex + 1} / {slides.length})
            </div>
            <div className="flex flex-wrap gap-2">
              {slides.map((s, si) => {
                const active = si === slideIndex % slides.length;
                return (
                  <button
                    key={s.src}
                    type="button"
                    onClick={() => setSlideIndex(si)}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                      active
                        ? "bg-[#141416] text-[#FAF8F4] border-[#141416]"
                        : "bg-transparent text-[#141416]/70 border-[#141416]/15 hover:border-[#D96B18] hover:text-[#D96B18]"
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#D96B18] hover:bg-[#141416] text-[#FAF8F4] font-semibold px-5 py-2.5 rounded-full text-xs uppercase tracking-wider transition-colors"
          >
            Launch Live
            <ArrowUpRight className="w-4 h-4" />
          </a>

          {project.mediaUrl && (
            <a
              href={project.mediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-[#141416]/20 hover:border-[#141416] text-[#141416] font-semibold px-4 py-2.5 rounded-full text-xs uppercase tracking-wider transition-colors"
            >
              Promo / Media
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}

          <Link
            href="/services#calculator"
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-wider text-[#141416]/65 hover:text-[#D96B18] px-2 py-2 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Build Similar
          </Link>
        </div>

        {(project.architecture || (project.stack && project.stack.length > 0)) && (
          <div className="pt-1 border-t border-[#141416]/10">
            <button
              type="button"
              onClick={() => setShowSpecs((s) => !s)}
              aria-expanded={showSpecs}
              className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-[#141416]/70 hover:text-[#D96B18] py-2 transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[#D96B18]" />
              <span>Architecture &amp; Stack</span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${
                  showSpecs ? "rotate-180" : ""
                }`}
              />
            </button>

            {showSpecs && (
              <div className="mt-2 p-4 rounded-xl bg-white/80 border border-[#141416]/10 space-y-3">
                {project.architecture && (
                  <p className="text-xs sm:text-sm text-[#141416]/80 leading-relaxed">
                    {project.architecture}
                  </p>
                )}
                {project.stack && project.stack.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-full bg-[#141416]/6 text-[#141416]/80 text-[11px] font-mono"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Media Stage Column */}
      <div
        ref={stageRef}
        className={`lg:col-span-7 ${isEven ? "lg:order-2" : "lg:order-1"}`}
      >
        <div className="rounded-2xl overflow-hidden border border-[#141416]/12 bg-[#141416] text-[#FAF8F4] shadow-xl">
          {/* Top Bar */}
          <div className="px-4 py-3 border-b border-white/10 bg-[#141416] flex items-center justify-between gap-3">
            <span className="text-[11px] font-mono uppercase tracking-widest text-white/80 truncate">
              {project.name} · {activeSlide.label}
            </span>

            {slides.length > 1 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  aria-label={`Previous ${project.name} slide`}
                  onClick={() =>
                    setSlideIndex((i) => (i - 1 + slides.length) % slides.length)
                  }
                  className="p-1 rounded-full text-white/75 hover:text-[#F28621] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <div className="flex items-center gap-1.5">
                  {slides.map((s, si) => (
                    <button
                      key={s.src}
                      type="button"
                      aria-label={`Select slide ${si + 1}`}
                      onClick={() => setSlideIndex(si)}
                      className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                        si === slideIndex % slides.length
                          ? "bg-[#F28621]"
                          : "bg-white/30"
                      }`}
                    />
                  ))}
                </div>
                <button
                  type="button"
                  aria-label={`Next ${project.name} slide`}
                  onClick={() => setSlideIndex((i) => (i + 1) % slides.length)}
                  className="p-1 rounded-full text-white/75 hover:text-[#F28621] hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Media Viewport — preserves full aspect ratio without clipping */}
          <div className="h-[340px] sm:h-[420px] w-full flex items-center justify-center p-3 bg-[#0E0E11] overflow-hidden">
            {activeSlide.type === "video" ? (
              <video
                ref={videoRef}
                key={activeSlide.src}
                src={activeSlide.src}
                poster={activeSlide.poster}
                loop
                muted
                playsInline
                preload="metadata"
                controls
                className="max-h-full max-w-full w-auto h-auto object-contain rounded-lg"
              />
            ) : (
              <div className="relative w-full h-full">
                <Image
                  key={activeSlide.src}
                  src={activeSlide.src}
                  alt={`${project.name} — ${activeSlide.label}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 55vw"
                  className="object-contain rounded-lg"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function WorkShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(SOLUTIONS.map((p) => p.category)))],
    []
  );

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return SOLUTIONS;
    return SOLUTIONS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>(".work-showcase-item");
      items.forEach((item) => {
        gsap.fromTo(
          item,
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: item,
              start: "top 86%",
              once: true,
            },
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, [filteredProjects]);

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Category Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2 pb-4"
        role="tablist"
        aria-label="Filter projects by category"
      >
        {categories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-xs font-mono uppercase tracking-wider transition-colors cursor-pointer border ${
                active
                  ? "bg-[#141416] text-[#FAF8F4] border-[#141416]"
                  : "bg-transparent text-[#141416]/70 border-[#141416]/15 hover:border-[#D96B18] hover:text-[#D96B18]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Showcase List */}
      <div>
        {filteredProjects.map((project, index) => (
          <ProjectCardStage key={project.id} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
