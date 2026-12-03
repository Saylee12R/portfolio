"use client";

import { useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { personal } from "../data";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { gentleReveal, getMagneticOffset, viewportConfig } from "./animations";

type MagneticKey = "email" | "copy" | "github" | "linkedin" | "resume" | "top";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const [horizon, setHorizon] = useState({ x: 50, y: 75, active: false });
  const [offsets, setOffsets] = useState<Partial<Record<MagneticKey, { x: number; y: number }>>>(
    {}
  );
  const shouldReduceMotion = useReducedMotion();

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${personal.email}`;
    }
  };

  const handleFooterPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / (rect.width || 1)) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / (rect.height || 1)) * 100));
    setHorizon({ x, y, active: true });
  };

  const handleFooterPointerLeave = () => {
    setHorizon((prev) => ({ ...prev, active: false }));
  };

  const onMagMove = (
    key: MagneticKey,
    e: React.PointerEvent<HTMLElement>,
    maxShift = 4
  ) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const offset = getMagneticOffset(
      e.clientX,
      e.clientY,
      e.currentTarget.getBoundingClientRect(),
      maxShift
    );
    setOffsets((prev) => ({ ...prev, [key]: offset }));
  };

  const onMagLeave = (key: MagneticKey) => {
    setOffsets((prev) => ({ ...prev, [key]: { x: 0, y: 0 } }));
  };

  const getTransform = (key: MagneticKey) => {
    const o = offsets[key];
    return o ? `translate3d(${o.x}px, ${o.y}px, 0)` : undefined;
  };

  return (
    <footer
      id="contact"
      tabIndex={-1}
      onPointerMove={handleFooterPointerMove}
      onPointerLeave={handleFooterPointerLeave}
      className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-20"
    >
      {/* Subtle cursor-responsive atmospheric horizon lighting */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-500"
          style={{
            opacity: horizon.active ? 1 : 0,
            background: `radial-gradient(520px circle at ${horizon.x}% ${horizon.y}%, rgba(169, 155, 255, 0.085), transparent 72%)`,
          }}
        />
      )}

      <motion.div
        variants={gentleReveal}
        initial={shouldReduceMotion ? false : "hidden"}
        whileInView="show"
        viewport={viewportConfig}
        className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10"
      >
        <div className="max-w-3xl">
          <p className="font-mono-celestial text-xs uppercase tracking-[0.2em] text-[#a99bff] mb-4">
            Contact
          </p>

          <h2
            className="font-editorial font-normal tracking-[-0.02em] leading-[1.06] text-[#f1f0f5]"
            style={{ fontSize: "clamp(2.35rem, 1.6rem + 2.8vw, 4.1rem)" }}
          >
            Always looking up,{" "}
            <span className="italic text-[#a99bff]">always building forward.</span>
          </h2>

          <p className="mt-5 text-base text-[#939bb0] font-light max-w-lg leading-relaxed">
            Open to software engineering internships, thoughtful collaborations, and building
            meaningful products.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a
              href={`mailto:${personal.email}`}
              onPointerMove={(e) => onMagMove("email", e, 4)}
              onPointerLeave={() => onMagLeave("email")}
              style={{ transform: getTransform("email") }}
              className="celestial-link-underline font-editorial text-2xl sm:text-3xl text-[#f1f0f5] border-b border-[#e5e5ff]/35 pb-1 hover:text-[#a99bff] hover:border-transparent transition-[color,border-color,transform] duration-300 ease-out"
            >
              {personal.email}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              onPointerMove={(e) => onMagMove("copy", e, 3.5)}
              onPointerLeave={() => onMagLeave("copy")}
              style={{ transform: getTransform("copy") }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-mono-celestial border transition-[color,border-color,background-color,transform] duration-300 ease-out min-h-[36px] cursor-pointer ${
                copied
                  ? "border-[#a99bff]/60 bg-[#a99bff]/12 text-[#a99bff]"
                  : "border-[#e5e5ff]/15 text-[#939bb0] hover:border-[#a99bff]/45 hover:text-[#f1f0f5]"
              }`}
            >
              <AnimatePresence mode="wait" initial={false}>
                {copied ? (
                  <motion.span
                    key="copied"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -2 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Check className="h-3.5 w-3.5 text-[#a99bff]" aria-hidden="true" />
                    <span>Copied to clipboard</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="copy"
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 2 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -2 }}
                    transition={{ duration: 0.16 }}
                    className="inline-flex items-center gap-1.5"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy email</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </div>

          <div aria-live="polite" className="sr-only">
            {copied ? `Email ${personal.email} copied to clipboard.` : ""}
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-7 text-sm text-[#f1f0f5]">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              onPointerMove={(e) => onMagMove("github", e, 3.5)}
              onPointerLeave={() => onMagLeave("github")}
              style={{ transform: getTransform("github") }}
              className="celestial-link-underline group inline-flex items-center gap-1.5 border-b border-[#e5e5ff]/25 pb-0.5 hover:border-transparent hover:text-[#a99bff] transition-[color,border-color,transform] duration-300 ease-out"
            >
              <GithubIcon
                size={14}
                className="text-[#939bb0] group-hover:text-[#a99bff] transition-colors"
              />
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
              onPointerMove={(e) => onMagMove("linkedin", e, 3.5)}
              onPointerLeave={() => onMagLeave("linkedin")}
              style={{ transform: getTransform("linkedin") }}
              className="celestial-link-underline group inline-flex items-center gap-1.5 border-b border-[#e5e5ff]/25 pb-0.5 hover:border-transparent hover:text-[#a99bff] transition-[color,border-color,transform] duration-300 ease-out"
            >
              <LinkedinIcon
                size={14}
                className="text-[#939bb0] group-hover:text-[#a99bff] transition-colors"
              />
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              onPointerMove={(e) => onMagMove("resume", e, 3.5)}
              onPointerLeave={() => onMagLeave("resume")}
              style={{ transform: getTransform("resume") }}
              className="celestial-link-underline group inline-flex items-center gap-1 border-b border-[#e5e5ff]/25 pb-0.5 hover:border-transparent hover:text-[#a99bff] transition-[color,border-color,transform] duration-300 ease-out"
            >
              <span>Resume</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        {/* Minimal Celestial Footer */}
        <div className="mt-24 pt-8 border-t border-[#e5e5ff]/[0.08] flex flex-wrap items-center justify-between gap-4 text-xs text-[#939bb0]">
          <span>
            © {new Date().getFullYear()} {personal.name} · {personal.location}
          </span>

          <a
            href="#home"
            onPointerMove={(e) => onMagMove("top", e, 3.5)}
            onPointerLeave={() => onMagLeave("top")}
            style={{ transform: getTransform("top") }}
            className="group inline-flex items-center gap-1.5 text-[#939bb0] hover:text-[#a99bff] transition-[color,transform] duration-300 ease-out"
          >
            <span>Back to top</span>
            <ArrowUp
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>
        </div>
      </motion.div>
    </footer>
  );
}
