"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useRef,
  useCallback,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "lenis/dist/lenis.css";

gsap.registerPlugin(ScrollTrigger);

interface SmoothScrollContextValue {
  scrollTo: (target: string | number | HTMLElement, offset?: number) => void;
}

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  scrollTo: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

const DEFAULT_HEADER_OFFSET = -80;

export const SmoothScrollProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const initLenis = () => {
      if (mediaQuery.matches) {
        lenisRef.current?.destroy();
        lenisRef.current = null;
        return undefined;
      }

      const lenis = new Lenis({
        lerp: 0.08,
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 1,
      });

      lenisRef.current = lenis;

      // Single ticker sync between Lenis and GSAP ScrollTrigger
      lenis.on("scroll", ScrollTrigger.update);

      const updateLenis = (time: number) => {
        lenis.raf(time * 1000);
      };

      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);

      return () => {
        gsap.ticker.remove(updateLenis);
        lenis.off("scroll", ScrollTrigger.update);
        lenis.destroy();
        if (lenisRef.current === lenis) {
          lenisRef.current = null;
        }
      };
    };

    let cleanup = initLenis();

    const handleMotionChange = () => {
      cleanup?.();
      cleanup = initLenis();
    };

    mediaQuery.addEventListener("change", handleMotionChange);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (mediaQuery.matches || !lenisRef.current) return;
      if (event.key === "Home") {
        event.preventDefault();
        lenisRef.current.scrollTo(0);
      } else if (event.key === "End") {
        event.preventDefault();
        lenisRef.current.scrollTo(document.body.scrollHeight);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      mediaQuery.removeEventListener("change", handleMotionChange);
      window.removeEventListener("keydown", handleKeyDown);
      cleanup?.();
    };
  }, []);

  useEffect(() => {
    const handleAnchorClick = (e: MouseEvent) => {
      const anchor = (e.target as HTMLElement | null)?.closest(
        'a[href^="#"]'
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const hash = anchor.getAttribute("href");
      if (!hash || hash === "#") return;

      const target = document.getElementById(hash.slice(1));
      if (!target) return;

      e.preventDefault();
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, { offset: DEFAULT_HEADER_OFFSET });
      } else {
        const top =
          target.getBoundingClientRect().top + window.scrollY + DEFAULT_HEADER_OFFSET;
        window.scrollTo({ top, behavior: "auto" });
      }
    };

    document.addEventListener("click", handleAnchorClick);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Home" && e.key !== "End") return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      const lenis = lenisRef.current;
      if (!lenis) return;

      e.preventDefault();
      if (e.key === "Home") {
        lenis.scrollTo(0);
      } else {
        lenis.scrollTo(document.documentElement.scrollHeight - window.innerHeight);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("click", handleAnchorClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  const scrollTo = useCallback(
    (target: string | number | HTMLElement, offset = DEFAULT_HEADER_OFFSET) => {
      const lenis = lenisRef.current;

      if (lenis) {
        if (typeof target === "string" && !target.startsWith("#")) {
          const el = document.getElementById(target);
          if (el) {
            lenis.scrollTo(el, { offset });
            return;
          }
        }
        lenis.scrollTo(target, { offset });
        return;
      }

      if (typeof target === "number") {
        window.scrollTo({ top: target, behavior: "auto" });
        return;
      }
      const el =
        typeof target === "string"
          ? document.getElementById(target.replace(/^#/, ""))
          : target;
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY + offset;
        window.scrollTo({ top, behavior: "auto" });
      }
    },
    []
  );

  return (
    <SmoothScrollContext.Provider value={{ scrollTo }}>
      {children}
    </SmoothScrollContext.Provider>
  );
};
