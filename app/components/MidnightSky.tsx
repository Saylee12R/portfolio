"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

type ActiveChapter = "home" | "work" | "achievements" | "stack" | "about" | "contact";

const FAR_STARS = [
  { x: "7%", y: "9%", size: 1.5, opacity: 0.45, twinkle: "slow" },
  { x: "16%", y: "22%", size: 1, opacity: 0.3, twinkle: "none" },
  { x: "24%", y: "6%", size: 2, opacity: 0.5, twinkle: "med" },
  { x: "35%", y: "14%", size: 1, opacity: 0.25, twinkle: "none" },
  { x: "48%", y: "8%", size: 1.5, opacity: 0.4, twinkle: "none" },
  { x: "61%", y: "18%", size: 2, opacity: 0.52, twinkle: "slow" },
  { x: "73%", y: "7%", size: 1.2, opacity: 0.35, twinkle: "none" },
  { x: "86%", y: "12%", size: 2, opacity: 0.56, twinkle: "med" },
  { x: "93%", y: "27%", size: 1.2, opacity: 0.35, twinkle: "none" },
  { x: "11%", y: "41%", size: 1.2, opacity: 0.28, twinkle: "none" },
  { x: "29%", y: "36%", size: 1.5, opacity: 0.32, twinkle: "slow" },
  { x: "55%", y: "44%", size: 1, opacity: 0.22, twinkle: "none" },
] as const;

const NEAR_STARS = [
  { x: "79%", y: "39%", size: 1.5, opacity: 0.38, twinkle: "none" },
  { x: "91%", y: "52%", size: 1.2, opacity: 0.3, twinkle: "slow" },
  { x: "6%", y: "64%", size: 1.5, opacity: 0.35, twinkle: "none" },
  { x: "21%", y: "72%", size: 1, opacity: 0.26, twinkle: "none" },
  { x: "42%", y: "67%", size: 1.5, opacity: 0.34, twinkle: "med" },
  { x: "66%", y: "74%", size: 1.2, opacity: 0.28, twinkle: "none" },
  { x: "84%", y: "68%", size: 2, opacity: 0.45, twinkle: "slow" },
  { x: "14%", y: "88%", size: 1.5, opacity: 0.38, twinkle: "none" },
  { x: "38%", y: "92%", size: 1, opacity: 0.25, twinkle: "none" },
  { x: "58%", y: "86%", size: 1.5, opacity: 0.4, twinkle: "med" },
  { x: "77%", y: "91%", size: 1.2, opacity: 0.3, twinkle: "none" },
  { x: "94%", y: "83%", size: 1.5, opacity: 0.42, twinkle: "none" },
] as const;

export default function MidnightSky() {
  const [chapter, setChapter] = useState<ActiveChapter>("home");
  const farLayerRef = useRef<HTMLDivElement>(null);
  const nearLayerRef = useRef<HTMLDivElement>(null);
  const pointerGlowRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll storytelling: observe section transitions calmly
  useEffect(() => {
    const ids: ActiveChapter[] = [
      "home",
      "work",
      "achievements",
      "stack",
      "about",
      "contact",
    ];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!elements.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setChapter(entry.target.id as ActiveChapter);
          }
        }
      },
      { rootMargin: "-35% 0px -45% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Subtle GPU-composited mouse parallax on the sparse star layers
  useEffect(() => {
    if (shouldReduceMotion || typeof window === "undefined") return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    let targetX = 0;
    let targetY = 0;
    let currentX = 0;
    let currentY = 0;
    let rafId = 0;
    let running = false;

    const update = () => {
      currentX += (targetX - currentX) * 0.08;
      currentY += (targetY - currentY) * 0.08;

      if (farLayerRef.current) {
        farLayerRef.current.style.transform = `translate3d(${currentX * 10}px, ${currentY * 10}px, 0)`;
      }
      if (nearLayerRef.current) {
        nearLayerRef.current.style.transform = `translate3d(${currentX * 22}px, ${currentY * 22}px, 0)`;
      }
      if (pointerGlowRef.current) {
        const px = (0.5 - currentX * 0.5) * 100;
        const py = (0.5 - currentY * 0.5) * 100;
        pointerGlowRef.current.style.background = `radial-gradient(460px circle at ${px}% ${py}%, rgba(169, 155, 255, 0.055), transparent 72%)`;
      }

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = window.requestAnimationFrame(update);
      } else {
        running = false;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetX = (e.clientX / window.innerWidth - 0.5) * -1;
      targetY = (e.clientY / window.innerHeight - 0.5) * -1;
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(update);
      }
    };

    const onPointerLeave = () => {
      targetX = 0;
      targetY = 0;
      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(update);
      }
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [shouldReduceMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base Deep Midnight Sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #080B18 0%, #0A0F20 55%, #080B18 100%)",
        }}
      />

      {/* Chapter 1: Hero Moonlight & Cosmic Lavender Mist */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          chapter === "home" ? "opacity-100" : "opacity-35"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 75% 45% at 78% 18%, rgba(169, 155, 255, 0.1), transparent 68%)",
        }}
      />

      {/* Chapter 2: Work / Worlds Atmospheric Depth */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          chapter === "work" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 24% 40%, rgba(169, 155, 255, 0.075), transparent 70%), radial-gradient(ellipse 55% 45% at 80% 72%, rgba(56, 189, 248, 0.045), transparent 70%)",
        }}
      />

      {/* Chapter 3: Achievements Constellation Whispers */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          chapter === "achievements" ? "opacity-100" : "opacity-0"
        }`}
      >
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="none"
          className="h-full w-full opacity-25"
        >
          <polyline
            fill="none"
            stroke="#A99BFF"
            strokeOpacity="0.32"
            strokeWidth="0.9"
            strokeDasharray="3 6"
            points="180,210 390,145 580,260 880,190 1160,295"
          />
          {[
            [180, 210],
            [390, 145],
            [580, 260],
            [880, 190],
            [1160, 295],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="2" fill="#E5E5FF" fillOpacity="0.65" />
          ))}
        </svg>
      </div>

      {/* Chapter 4: Stack & About Quiet Deep Navy */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          chapter === "stack" || chapter === "about" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 70% 55% at 50% 45%, rgba(16, 24, 43, 0.8), transparent 75%)",
        }}
      />

      {/* Chapter 5: Contact Distant Horizon Glow */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          chapter === "contact" ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background:
            "radial-gradient(ellipse 90% 42% at 50% 100%, rgba(169, 155, 255, 0.16) 0%, rgba(229, 229, 255, 0.04) 45%, transparent 72%)",
        }}
      />

      {/* Subtle cursor-reactive moonlight veil (desktop fine pointer only) */}
      <div
        ref={pointerGlowRef}
        className="absolute inset-0 transition-opacity duration-700"
      />

      {/* Far Starfield Layer */}
      <div className="sky-scroll-layer absolute -inset-10">
        <div ref={farLayerRef} className="absolute inset-0 will-change-transform">
          {FAR_STARS.map((star, idx) => (
            <span
              key={idx}
              className={`absolute rounded-full bg-[#e5e5ff] ${
                star.twinkle === "slow"
                  ? "star-twinkle-slow"
                  : star.twinkle === "med"
                  ? "star-twinkle-med"
                  : ""
              }`}
              style={{
                left: star.x,
                top: star.y,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
              }}
            />
          ))}
        </div>
      </div>

      {/* Near Starfield Layer */}
      <div className="sky-scroll-layer absolute -inset-10">
        <div ref={nearLayerRef} className="absolute inset-0 will-change-transform">
          {NEAR_STARS.map((star, idx) => (
            <span
              key={idx}
              className={`absolute rounded-full bg-[#e5e5ff] ${
                star.twinkle === "slow"
                  ? "star-twinkle-slow"
                  : star.twinkle === "med"
                  ? "star-twinkle-med"
                  : ""
              }`}
              style={{
                left: star.x,
                top: star.y,
                width: `${star.size}px`,
                height: `${star.size}px`,
                opacity: star.opacity,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
