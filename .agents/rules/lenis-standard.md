---
trigger: always_on
description: Gift Mukhwana Technology Group global frontend standard — Lenis + GSAP ScrollTrigger & interactive craft
---

# GLOBAL FRONTEND STANDARD — GIFT MUKHWANA TECHNOLOGY GROUP

- **Default Stack**: Lenis (`lenis`) + GSAP ScrollTrigger (`gsap`) is the permanent default scrolling and motion building block for all frontend projects.
- **Single Ticker Sync**: Sync Lenis with GSAP via `lenis.on("scroll", ScrollTrigger.update)` and `gsap.ticker.add((time) => lenis.raf(time * 1000))` with `gsap.ticker.lagSmoothing(0)`. Never run duplicate RAF loops.
- **No Mere Card-and-Word Pages**: Build tactile, scroll-choreographed, interactive experiences (pinned showcases, physics/canvas interactions, live product previews) rather than static text-heavy card grids.
- **Accessibility & Mobile**: Respect `prefers-reduced-motion: reduce`, preserve keyboard navigation, keep native touch scrolling (`syncTouch: false`) fast on mobile, and use `data-lenis-prevent` on modals/nested scroll areas.
