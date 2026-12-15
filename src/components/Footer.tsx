"use client";

import React from "react";
import Link from "next/link";
import { GMLogo } from "./GMLogo";
import { PERSONAL_INFO } from "@/data/portfolioData";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";

export const Footer: React.FC = () => {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="bg-[#141416] text-[#FAF8F4] pt-16 pb-10 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10 items-start">
          <div className="md:col-span-5 space-y-3">
            <GMLogo variant="full" size="md" />
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm">
              Full-stack software, AI assistants, and custom business systems built in Nairobi for teams worldwide.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <div className="text-xs font-mono text-[#F28621] uppercase tracking-wider font-semibold">
              Navigation
            </div>
            <ul className="space-y-2 text-sm text-zinc-400">
              <li>
                <a href="#statement" className="hover:text-white transition-colors">
                  Practice
                </a>
              </li>
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <a href="#stack" className="hover:text-white transition-colors">
                  Stack
                </a>
              </li>
              <li>
                <a href="#journey" className="hover:text-white transition-colors">
                  Trajectory
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
              <li>
                <a
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <div className="text-xs font-mono text-[#F28621] uppercase tracking-wider font-semibold">
              Direct Contact
            </div>
            <div className="text-sm text-zinc-300">
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="hover:text-[#F28621] transition-colors"
              >
                {PERSONAL_INFO.email}
              </a>
            </div>
            <div className="text-sm text-zinc-300">
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#F28621] transition-colors"
              >
                {PERSONAL_INFO.phoneFormatted}
              </a>
            </div>
            <div className="text-xs text-zinc-500 pt-1">
              {PERSONAL_INFO.location}
            </div>
          </div>
        </div>

        {/* Giant Editorial Wordmark like SOLCO */}
        <div className="py-10 border-b border-white/10 overflow-hidden">
          <div className="text-[9.5vw] sm:text-[8.5vw] font-bold tracking-tighter leading-none text-white/95 uppercase select-none whitespace-nowrap">
            GIFT MUKHWANA
          </div>
        </div>

        <div className="pt-8 pb-12 sm:pb-0 sm:pr-36 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
          <div>&copy; {new Date().getFullYear()} Gift Mukhwana.</div>

          <button
            type="button"
            onClick={() => scrollTo(0, 0)}
            className="flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
