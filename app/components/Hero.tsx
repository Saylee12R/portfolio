"use client";

import { useState, useRef } from "react";
import { ArrowDownRight, ArrowUpRight, Sparkles } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { personal } from "../data";
import { getMagneticOffset } from "./animations";

const GRAVITATIONAL_PARTICLES = [
  { angle: 18, radius: "43%", size: 2, opacity: 0.55, tone: "lavender" },
  { angle: 74, radius: "46%", size: 1.5, opacity: 0.4, tone: "star" },
  { angle: 132, radius: "41%", size: 2, opacity: 0.5, tone: "star" },
  { angle: 196, radius: "47%", size: 1.5, opacity: 0.35, tone: "lavender" },
  { angle: 254, radius: "42%", size: 2, opacity: 0.6, tone: "star" },
  { angle: 312, radius: "45%", size: 1.5, opacity: 0.42, tone: "lavender" },
] as const;

const OUTER_DUST_PARTICLES = [
  { angle: 44, radius: "49%", size: 1.5, opacity: 0.32 },
  { angle: 162, radius: "50%", size: 1, opacity: 0.28 },
  { angle: 288, radius: "49%", size: 1.5, opacity: 0.36 },
] as const;

export default function Hero() {
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [eclipseTaps, setEclipseTaps] = useState(0);
  const [eclipseHovered, setEclipseHovered] = useState(false);
  const [ctaOffset, setCtaOffset] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const isTotality = eclipseTaps >= 3;

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    setParallax({ x: nx, y: ny });
  };

  const handlePointerLeave = () => {
    setParallax({ x: 0, y: 0 });
  };

  const handleCtaMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    setCtaOffset(
      getMagneticOffset(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect(), 4.5)
    );
  };

  const handleCtaLeave = () => {
    setCtaOffset({ x: 0, y: 0 });
  };

  const handleEclipseClick = () => {
    setEclipseTaps((prev) => (prev >= 3 ? 0 : prev + 1));
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  const px = shouldReduceMotion ? 0 : parallax.x;
  const py = shouldReduceMotion ? 0 : parallax.y;

  return (
    <section
      id="home"
      ref={sectionRef}
      tabIndex={-1}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-[92dvh] flex items-center pt-28 pb-12 sm:pt-40 sm:pb-24 border-b border-[#e5e5ff]/[0.08]"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 lg:gap-10 items-center">
          {/* Left Editorial Identity (7 cols) */}
          <div className="lg:col-span-7 relative z-10">
            <p className="font-mono-celestial text-xs uppercase tracking-[0.2em] text-[#939bb0] mb-6">
              {personal.role}
            </p>

            <h1
              className="font-editorial font-normal tracking-[-0.02em] leading-[1.03] text-[#f1f0f5]"
              style={{ fontSize: "clamp(2.75rem, 1.8rem + 3.6vw, 4.75rem)" }}
            >
              {personal.headlineLead}
              <br />
              <span className="italic text-[#a99bff]">
                {personal.headlineAccent}
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base sm:text-[17px] leading-[1.75] text-[#939bb0] font-light">
              {personal.intro}
            </p>

            {/* Primary CTA & Quiet Channels */}
            <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#work"
                onPointerMove={handleCtaMove}
                onPointerLeave={handleCtaLeave}
                style={{
                  transform: `translate3d(${ctaOffset.x}px, ${ctaOffset.y}px, 0)`,
                }}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#a99bff] px-6 py-3 text-sm font-medium text-[#080b18] transition-[background-color,box-shadow,transform] duration-300 ease-out hover:bg-[#e5e5ff] hover:shadow-[0_0_24px_rgba(169,155,255,0.28)] min-h-[44px]"
              >
                <span>Explore Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <div className="flex flex-wrap items-center gap-6 text-sm text-[#f1f0f5]">
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="celestial-link-underline group inline-flex items-center gap-1 border-b border-[#e5e5ff]/25 pb-0.5 hover:border-transparent hover:text-[#a99bff] transition-colors"
                >
                  <span>Resume</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="celestial-link-underline group inline-flex items-center gap-1 border-b border-[#e5e5ff]/25 pb-0.5 hover:border-transparent hover:text-[#a99bff] transition-colors"
                >
                  <span>GitHub</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="celestial-link-underline group inline-flex items-center gap-1 border-b border-[#e5e5ff]/25 pb-0.5 hover:border-transparent hover:text-[#a99bff] transition-colors"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            {/* Subtle "Explore the universe" Hint */}
            <div className="mt-12 flex items-center gap-3">
              <button
                type="button"
                onClick={openCommandPalette}
                className="group inline-flex items-center gap-2 text-xs font-mono-celestial text-[#939bb0] hover:text-[#a99bff] transition-colors min-h-[36px]"
              >
                <Sparkles
                  className="h-3.5 w-3.5 text-[#a99bff] transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Explore the universe</span>
                <span className="rounded border border-[#e5e5ff]/15 px-1.5 py-0.5 text-[10px] text-[#e5e5ff]/75 transition-colors group-hover:border-[#a99bff]/45 group-hover:text-[#e5e5ff]">
                  ⌘K
                </span>
              </button>
            </div>
          </div>

          {/* Right Interactive Celestial Eclipse Visual (5 cols) */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center py-2 lg:py-0 hero-celestial-scroll">
            <div className="relative flex h-60 w-60 sm:h-[360px] sm:w-[360px] items-center justify-center">
              {/* Wide Soft Atmospheric Scattering (Depth 1) */}
              <div
                aria-hidden="true"
                className="eclipse-breathe eclipse-atmosphere absolute -inset-10 rounded-full blur-2xl transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${px * 5}px, ${py * 5}px, 0) scale(${
                    isTotality ? 1.08 : eclipseHovered ? 1.03 : 1
                  })`,
                }}
              />

              {/* Delicate Gravitational Dust Particles Orbiting Eclipse (Depth 1.5) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-transform duration-500 ease-out"
                style={{
                  transform: `translate3d(${px * 7}px, ${py * 7}px, 0) scale(${
                    isTotality ? 1.06 : eclipseHovered ? 1.02 : 1
                  })`,
                }}
              >
                <div className="eclipse-orbit-cw absolute inset-0">
                  {GRAVITATIONAL_PARTICLES.map((p, idx) => {
                    const rad = (p.angle * Math.PI) / 180;
                    const dist = parseFloat(p.radius);
                    const left = `${50 + Math.cos(rad) * dist}%`;
                    const top = `${50 + Math.sin(rad) * dist}%`;
                    return (
                      <span
                        key={idx}
                        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full"
                        style={{
                          left,
                          top,
                          width: `${p.size}px`,
                          height: `${p.size}px`,
                          opacity: isTotality ? Math.min(0.85, p.opacity + 0.2) : p.opacity,
                          backgroundColor: p.tone === "lavender" ? "#a99bff" : "#e5e5ff",
                          boxShadow:
                            p.tone === "lavender"
                              ? "0 0 8px rgba(169, 155, 255, 0.55)"
                              : "0 0 6px rgba(229, 229, 255, 0.45)",
                        }}
                      />
                    );
                  })}
                </div>
                <div className="eclipse-orbit-ccw absolute inset-0">
                  {OUTER_DUST_PARTICLES.map((p, idx) => {
                    const rad = (p.angle * Math.PI) / 180;
                    const dist = parseFloat(p.radius);
                    const left = `${50 + Math.cos(rad) * dist}%`;
                    const top = `${50 + Math.sin(rad) * dist}%`;
                    return (
                      <span
                        key={idx}
                        className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e5e5ff]"
                        style={{
                          left,
                          top,
                          width: `${p.size}px`,
                          height: `${p.size}px`,
                          opacity: isTotality ? p.opacity + 0.18 : p.opacity,
                        }}
                      />
                    );
                  })}
                </div>
              </div>

              {/* Asymmetric Solar/Lunar Corona Haze (Depth 2) */}
              <div
                aria-hidden="true"
                className="eclipse-corona-outer absolute inset-6 sm:inset-9 rounded-full blur-2xl transition-all duration-500 ease-out"
                style={{
                  opacity: isTotality ? 0.95 : eclipseHovered ? 0.85 : 0.75,
                  transform: `translate3d(${px * 9}px, ${py * 9}px, 0)`,
                }}
              />
              <div
                aria-hidden="true"
                className="eclipse-corona-inner absolute inset-9 sm:inset-14 rounded-full blur-xl transition-all duration-500 ease-out"
                style={{
                  opacity: isTotality ? 1 : eclipseHovered ? 0.96 : 0.9,
                  transform: `translate3d(${px * 10}px, ${py * 10}px, 0)`,
                }}
              />

              {/* Delicate Limb Rim Light Arc */}
              <div
                aria-hidden="true"
                className="eclipse-limb-arc absolute inset-[52px] sm:inset-[78px] rounded-full transition-transform duration-300 ease-out"
                style={{
                  opacity: isTotality ? 1 : eclipseHovered ? 0.95 : 0.85,
                  transform: `translate3d(${px * 12}px, ${py * 12}px, 0) rotate(${
                    eclipseTaps * 18 + (eclipseHovered ? 6 : 0)
                  }deg)`,
                }}
              />

              {/* Dark Occulting Celestial Body — Subtle Secret Easter Egg Button */}
              <button
                type="button"
                onClick={handleEclipseClick}
                onPointerEnter={() => setEclipseHovered(true)}
                onPointerLeave={() => setEclipseHovered(false)}
                aria-label={
                  isTotality
                    ? "Lunar eclipse in totality. Activate to reset."
                    : "Celestial eclipse. Activate three times to reveal totality."
                }
                className="eclipse-disc relative h-34 w-34 sm:h-[204px] sm:w-[204px] rounded-full cursor-pointer transition-transform duration-300 ease-out focus-visible:outline-offset-8"
                style={{
                  transform: `translate3d(${px * 14}px, ${py * 14}px, 0) scale(${
                    eclipseTaps === 1
                      ? 0.99
                      : eclipseTaps === 2
                      ? 1.01
                      : eclipseHovered
                      ? 1.015
                      : 1
                  })`,
                }}
              >
                {/* Diamond-Ring / Baily's Bead Corona Flare */}
                <span
                  aria-hidden="true"
                  className="absolute left-[14%] top-[14%] h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#e5e5ff] transition-all duration-500"
                  style={{
                    boxShadow: isTotality
                      ? "0 0 26px 8px rgba(229,229,255,0.85), 0 0 54px 14px rgba(169,155,255,0.65)"
                      : "0 0 18px 4px rgba(229,229,255,0.65), 0 0 36px 8px rgba(169,155,255,0.45)",
                  }}
                />
                <span
                  aria-hidden="true"
                  className="absolute left-[14%] top-[14%] h-px w-10 -translate-x-1/2 -translate-y-1/2 rotate-[-38deg] bg-gradient-to-r from-transparent via-[#e5e5ff]/75 to-transparent"
                />
                <span
                  aria-hidden="true"
                  className="absolute left-[14%] top-[14%] h-10 w-px -translate-x-1/2 -translate-y-1/2 rotate-[-38deg] bg-gradient-to-b from-transparent via-[#a99bff]/60 to-transparent"
                />
              </button>

              {/* Surrounding Subtle Distant Stars (Counter-Parallax Depth) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 transition-transform duration-300 ease-out"
                style={{
                  transform: `translate3d(${px * -8}px, ${py * -8}px, 0)`,
                }}
              >
                <span className="absolute right-8 top-10 h-1 w-1 rounded-full bg-[#e5e5ff]/55" />
                <span className="absolute left-6 bottom-12 h-1.5 w-1.5 rounded-full bg-[#e5e5ff]/40" />
                <span className="absolute right-12 bottom-16 h-1 w-1 rounded-full bg-[#a99bff]/45" />
                <span className="absolute left-12 top-8 h-px w-px rounded-full bg-[#e5e5ff]/50" />
              </div>
            </div>

            {/* Secret Totality Message (Revealed after 3 clicks on the moon) */}
            <div aria-live="polite" className="min-h-[24px] mt-1 text-center">
              {isTotality && (
                <p className="font-editorial italic text-sm text-[#e5e5ff]/90 tracking-wide">
                  Totality — even in shadow, the corona reveals what systems hide.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
