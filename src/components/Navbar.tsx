"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { GMLogo } from "./GMLogo";
import { Menu, X } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const goTo = (id: string, offset = -80) => {
    setMobileMenuOpen(false);
    if (pathname === "/") {
      scrollTo(id, offset);
    } else {
      router.push(`/#${id}`);
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FAF8F4]/95 backdrop-blur-md py-3.5 border-b border-[#141416]/10 text-[#141416]"
          : "bg-[#FAF8F4]/80 backdrop-blur-md py-4 border-b border-[#141416]/5 text-[#141416]"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === "/") {
                e.preventDefault();
                goTo("hero", 0);
              }
            }}
            className="flex items-center gap-3 cursor-pointer"
          >
            <div className="px-2.5 py-1 rounded-lg bg-[#141416] text-white">
              <GMLogo variant="mark" size="sm" />
            </div>
            <span className="font-semibold tracking-tight text-sm sm:text-base text-[#141416]">
              Gift Mukhwana
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8 text-xs font-mono uppercase tracking-widest text-[#141416]/75">
            <button
              type="button"
              onClick={() => goTo("statement")}
              className="hover:text-[#D96B18] transition-colors cursor-pointer"
            >
              Practice
            </button>
            <Link
              href="/work"
              className={`hover:text-[#D96B18] transition-colors ${
                pathname === "/work" ? "text-[#D96B18] font-bold" : ""
              }`}
            >
              Work
            </Link>
            <Link
              href="/services"
              className={`hover:text-[#D96B18] transition-colors ${
                pathname === "/services" ? "text-[#D96B18] font-bold" : ""
              }`}
            >
              Services &amp; Rates
            </Link>
            <button
              type="button"
              onClick={() => goTo("contact")}
              className="hover:text-[#D96B18] transition-colors cursor-pointer"
            >
              Contact
            </button>
          </div>

          <div className="hidden md:flex items-center">
            <Link
              href="/services#calculator"
              className="bg-[#141416] hover:bg-[#D96B18] text-[#FAF8F4] font-semibold px-5 py-2 rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Get a Quote
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#141416] hover:text-[#D96B18] transition-colors"
            aria-label="Toggle navigation"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden mt-4 bg-[#FAF8F4] border border-[#141416]/15 rounded-xl p-5 shadow-2xl space-y-3 text-[#141416]">
            <button
              type="button"
              onClick={() => goTo("statement")}
              className="block w-full text-left px-3 py-2 text-sm font-medium hover:text-[#D96B18]"
            >
              Practice
            </button>
            <Link
              href="/work"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-3 py-2 text-sm font-medium hover:text-[#D96B18]"
            >
              Work
            </Link>
            <Link
              href="/services"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-left px-3 py-2 text-sm font-medium hover:text-[#D96B18]"
            >
              Services &amp; Rates
            </Link>
            <button
              type="button"
              onClick={() => goTo("contact")}
              className="block w-full text-left px-3 py-2 text-sm font-medium hover:text-[#D96B18]"
            >
              Contact
            </button>
            <div className="pt-2">
              <Link
                href="/services#calculator"
                onClick={() => setMobileMenuOpen(false)}
                className="block w-full bg-[#141416] text-[#FAF8F4] font-semibold py-2.5 rounded-full text-xs uppercase tracking-wider text-center"
              >
                Get a Quote
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};
