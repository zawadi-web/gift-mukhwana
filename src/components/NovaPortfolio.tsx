"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PERSONAL_INFO, SOLUTIONS } from "@/data/portfolioData";
import { submitContact } from "@/lib/submitContact";
import { useSmoothScroll } from "./SmoothScrollProvider";

gsap.registerPlugin(ScrollTrigger);

export const NovaPortfolio: React.FC = () => {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const { scrollTo } = useSmoothScroll();
  const [activeProject, setActiveProject] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  // Contact form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  useEffect(() => {
    document.body.classList.toggle("menu-open", menuOpen);
    return () => {
      document.body.classList.remove("menu-open");
    };
  }, [menuOpen]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      const hero = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "+=220%",
          scrub: 0.6,
          pin: ".hero-sticky",
        },
      });

      hero
        .to(".hero-layer-a", { scale: 1.12, opacity: 0, duration: 1 }, 0)
        .to(".hero-layer-b", { scale: 1.04, opacity: 1, duration: 1 }, 0.55)
        .to(".hero-layer-b", { scale: 1.1, opacity: 0, duration: 1 }, 1.8)
        .to(".hero-layer-c", { scale: 1.02, opacity: 1, duration: 1 }, 2)
        .to(
          ".title-line:first-child span",
          { yPercent: -120, opacity: 0, duration: 0.8 },
          0.4
        )
        .to(".title-line-indent span", { xPercent: 8, duration: 2.4 }, 0)
        .to(
          ".ring-progress",
          { strokeDashoffset: 0, duration: 3, ease: "none" },
          0
        );

      gsap.to(".statement-text span", {
        color: "rgba(20,20,22,1)",
        stagger: 0.22,
        scrollTrigger: {
          trigger: ".statement-text",
          start: "top 68%",
          end: "bottom 42%",
          scrub: 0.8,
        },
      });

      const mm = gsap.matchMedia();
      mm.add("(min-width: 901px)", () => {
        gsap.to(".pillars-track", {
          x: () => -window.innerWidth * 2,
          ease: "none",
          scrollTrigger: {
            trigger: ".pillars",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.8,
            pin: ".pillars-track",
            invalidateOnRefresh: true,
          },
        });
      });

      gsap.from(".contact-main h2", {
        y: 80,
        opacity: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: { trigger: ".contact-main", start: "top 75%" },
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const selectProject = (index: number) => {
    setActiveProject(index);
    setSlideIndex(0);
  };

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    setMenuOpen(false);
    scrollTo(id, 0);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSending(true);
    setSent(false);
    setContactError(null);
    try {
      const result = await submitContact({
        name,
        email,
        serviceNeeded: "Studio Inquiry",
        message,
      });
      if (result.ok) {
        setSent(true);
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setContactError(
          result.error || "Could not send inquiry. Please message on WhatsApp."
        );
      }
    } finally {
      setSending(false);
    }
  };

  const currentProject = SOLUTIONS[activeProject] ?? SOLUTIONS[0];
  const slides = currentProject.slides;
  const activeSlide = slides[slideIndex % slides.length] ?? slides[0];

  return (
    <div ref={rootRef}>
      {/* ── Fixed Mix-Blend-Difference Navigation ── */}
      <header className="nav">
        <a
          href="#hero"
          className="brand"
          onClick={(e) => handleNavClick(e, "hero")}
        >
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <polygon points="16,2 30,16 16,30 2,16" />
            <circle cx="16" cy="16" r="2.2" />
          </svg>
          <span>GIFT MUKHWANA</span>
        </a>

        <nav className="nav-links" aria-label="Primary">
          <Link href="/work">Work</Link>
          <a href="#about" onClick={(e) => handleNavClick(e, "about")}>
            About
          </a>
          <Link href="/services">Services</Link>
          <a href="#contact" onClick={(e) => handleNavClick(e, "contact")}>
            Contact
          </a>
        </nav>

        <button
          type="button"
          className="menu-button"
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          onClick={() => setMenuOpen((o) => !o)}
        >
          <span />
          <span />
        </button>
      </header>

      {/* ── Mobile Fullscreen Overlay ── */}
      <div
        className={`mobile-menu ${menuOpen ? "open" : ""}`}
        aria-hidden={!menuOpen}
      >
        <nav aria-label="Mobile">
          <Link href="/work" onClick={() => setMenuOpen(false)}>
            Work
          </Link>
          <a href="#about" onClick={(e) => handleNavClick(e, "about")}>
            About
          </a>
          <Link href="/services" onClick={() => setMenuOpen(false)}>
            Services
          </Link>
          <a href="#contact" onClick={(e) => handleNavClick(e, "contact")}>
            Contact
          </a>
        </nav>
      </div>

      {/* ── 1. Hero (300vh Sticky 3-Layer Crossfade) ── */}
      <section id="hero" className="hero">
        <div className="hero-sticky">
          <div className="hero-media">
            <div className="hero-layer hero-layer-a" />
            <div className="hero-layer hero-layer-b" />
            <div className="hero-layer hero-layer-c" />
          </div>
          <div className="hero-grain" aria-hidden="true" />

          <div className="progress-ring" aria-hidden="true">
            <svg viewBox="0 0 74 74">
              <circle className="ring-track" cx="37" cy="37" r="34" />
              <circle className="ring-progress" cx="37" cy="37" r="34" />
            </svg>
            <span>01</span>
          </div>

          <div className="hero-copy">
            <div className="eyebrow">
              <span>Independent software &amp; systems builder</span>
              <span>2026</span>
            </div>
            <h1 className="hero-title">
              <div className="title-line">
                <span>Ideas</span>
              </div>
              <div className="title-line title-line-indent">
                <span>
                  into <em>impact.</em>
                </span>
              </div>
            </h1>
          </div>
        </div>
      </section>

      {/* ── 2. Statement (4-Line Scrub Reveal + Compact Marquee) ── */}
      <section id="about" className="statement">
        <div className="statement-head">
          <p className="section-label">What I Believe</p>
          <p className="statement-index">(01—04)</p>
        </div>

        <p className="statement-text">
          <span>Software should feel</span>
          <span>effortless to use,</span>
          <span>resilient under load,</span>
          <span>and built to last.</span>
        </p>

        <div className="marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>
              Systems <i>•</i> AI Assistants <i>•</i> Safaricom M-Pesa &amp;
              Paystack <i>•</i> Motion <i>•</i>{" "}
            </span>
            <span>
              Systems <i>•</i> AI Assistants <i>•</i> Safaricom M-Pesa &amp;
              Paystack <i>•</i> Motion <i>•</i>{" "}
            </span>
          </div>
        </div>
      </section>

      {/* ── 3. Pillars (300vh Horizontal Track on Desktop) ── */}
      <section id="work" className="pillars">
        <div className="pillars-track">
          <article className="pillar pillar-one">
            <div className="pillar-number" aria-hidden="true">
              01
            </div>
            <div className="pillar-image" />
            <div className="pillar-copy">
              <p>01 / Architecture</p>
              <h2>Systems</h2>
              <p className="pillar-detail">
                Offline-first POS engines, relational PostgreSQL schemas, and
                sub-15ms operational interfaces built for real businesses.
              </p>
            </div>
          </article>

          <article className="pillar pillar-two">
            <div className="pillar-number" aria-hidden="true">
              02
            </div>
            <div className="pillar-image" />
            <div className="pillar-copy">
              <p>02 / Intelligence</p>
              <h2>AI &amp; Voice</h2>
              <p className="pillar-detail">
                Zero-training health companions and 24/7 bilingual English &amp;
                Kiswahili WhatsApp assistants grounded in live inventory.
              </p>
            </div>
          </article>

          <article className="pillar pillar-three">
            <div className="pillar-number" aria-hidden="true">
              03
            </div>
            <div className="pillar-image" />
            <div className="pillar-copy">
              <p>03 / Execution</p>
              <h2>Payments</h2>
              <p className="pillar-detail">
                Idempotent Safaricom M-Pesa Daraja STK Push, Paystack checkouts,
                and verified webhook pipelines deployed worldwide.
              </p>
            </div>
          </article>
        </div>
      </section>

      {/* ── 4. Selected Work Split Browser + Brag Media Carousel ── */}
      <section id="projects" className="projects">
        <div className="projects-header">
          <p className="section-label">Selected Work</p>
          <div className="flex items-center gap-4">
            <Link
              href="/work"
              className="text-xs font-mono uppercase tracking-widest text-[#d96b18] hover:underline"
            >
              All Work ↗
            </Link>
            <p>2024—2026</p>
          </div>
        </div>

        <div className="project-browser">
          <div className="project-index" role="tablist" aria-label="Projects">
            {SOLUTIONS.map((project, index) => {
              const isActive = index === activeProject;
              return (
                <button
                  key={project.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`project-row ${isActive ? "active" : ""}`}
                  onMouseEnter={() => selectProject(index)}
                  onClick={() => selectProject(index)}
                  onFocus={() => selectProject(index)}
                >
                  <span className="project-no">{project.number}</span>
                  <span className="project-name">{project.name}</span>
                  <span className="project-type">{project.category}</span>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Brag-Output Video & Poster Carousel */}
          <div className="project-stage text-[#faf8f4]">
            <div className="project-preview active text-[#faf8f4]">
              {/* Top Bar: Slide Label & Carousel Controls */}
              <div className="shrink-0 px-4 py-3 border-b border-white/10 bg-[#141416] flex items-center justify-between gap-3">
                <span className="text-[10px] uppercase tracking-widest text-white/85 truncate">
                  {currentProject.name} · {activeSlide.label}
                </span>

                {slides.length > 1 && (
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      aria-label="Previous slide"
                      onClick={() =>
                        setSlideIndex(
                          (i) => (i - 1 + slides.length) % slides.length
                        )
                      }
                      className="px-2 py-0.5 text-xs text-white/80 hover:text-[#f28621] cursor-pointer"
                    >
                      ←
                    </button>
                    {slides.map((s, si) => (
                      <button
                        key={s.src}
                        type="button"
                        aria-label={`Slide ${si + 1}`}
                        onClick={() => setSlideIndex(si)}
                        className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                          si === slideIndex % slides.length
                            ? "bg-[#f28621]"
                            : "bg-white/35"
                        }`}
                      />
                    ))}
                    <button
                      type="button"
                      aria-label="Next slide"
                      onClick={() =>
                        setSlideIndex((i) => (i + 1) % slides.length)
                      }
                      className="px-2 py-0.5 text-xs text-white/80 hover:text-[#f28621] cursor-pointer"
                    >
                      →
                    </button>
                  </div>
                )}
              </div>

              {/* Media Viewport: Fits 100% of vertical 9:16 & landscape assets without clipping */}
              <div className="flex-1 min-h-0 w-full flex items-center justify-center p-3 bg-[#0e0e11] overflow-hidden">
                {activeSlide.type === "video" ? (
                  <video
                    key={activeSlide.src}
                    src={activeSlide.src}
                    poster={activeSlide.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    controls
                    className="max-h-full max-w-full w-auto h-auto object-contain"
                  />
                ) : (
                  <div className="relative w-full h-full">
                    <Image
                      key={activeSlide.src}
                      src={activeSlide.src}
                      alt={`${currentProject.name} — ${activeSlide.label}`}
                      fill
                      sizes="(max-width: 900px) 100vw, 55vw"
                      className="object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Dedicated Footer Bar (never overlaps video controls): Description + Launch */}
              <div className="shrink-0 px-4 sm:px-5 py-3.5 border-t border-white/10 bg-[#141416] flex items-center justify-between gap-3 flex-wrap">
                <span className="text-white/85 text-xs sm:text-sm">
                  {currentProject.line}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={currentProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="preview-link !bg-[#f28621] !text-[#141416] font-semibold hover:!bg-[#ff9a45]"
                  >
                    Launch ↗
                  </a>
                  {currentProject.mediaUrl && (
                    <a
                      href={currentProject.mediaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="preview-link"
                    >
                      Media ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 5. Contact & Footer ── */}
      <section id="contact" className="contact">
        <div className="contact-top">
          <p className="section-label">Start a Conversation</p>
          <p>
            Available for selected projects
            <br />
            {PERSONAL_INFO.location}
            <br />
            <a
              href={PERSONAL_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#f28621] underline-offset-4 hover:text-[#f28621] transition-colors"
            >
              WhatsApp: {PERSONAL_INFO.phoneFormatted} ↗
            </a>
          </p>
        </div>

        <div className="contact-main">
          <h2>
            Have a bold idea?
            <br />
            Let’s make <em>it real.</em>
          </h2>

          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </div>
            <div className="form-field">
              <label htmlFor="contact-brief">Brief</label>
              <textarea
                id="contact-brief"
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tell me what you're building..."
              />
            </div>

            <button type="submit" className="submit-button" disabled={sending}>
              <span>
                {sent
                  ? "Inquiry received"
                  : sending
                  ? "Sending..."
                  : "Send inquiry"}
              </span>
              <span>{sent ? "✓" : "↗"}</span>
            </button>

            {sent && (
              <p
                role="status"
                className="text-xs sm:text-sm text-emerald-400 pt-2"
              >
                Inquiry sent! Gift will reply to your email shortly.
              </p>
            )}

            {contactError && (
              <p
                role="alert"
                className="text-xs sm:text-sm text-amber-400 pt-2"
              >
                {contactError}{" "}
                <a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold"
                >
                  Chat on WhatsApp ↗
                </a>
              </p>
            )}
          </form>
        </div>

        <footer className="site-footer">
          <span className="footer-wordmark">Gift Mukhwana</span>
          <div className="footer-meta">
            <p>
              NAIROBI / REMOTE WORLDWIDE ·{" "}
              <a
                href={PERSONAL_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#f28621] transition-colors"
              >
                WHATSAPP {PERSONAL_INFO.phone}
              </a>
            </p>
            <button
              type="button"
              className="back-top"
              onClick={() => scrollTo(0, 0)}
            >
              Back to top ↑
            </button>
          </div>
        </footer>
      </section>
    </div>
  );
};
