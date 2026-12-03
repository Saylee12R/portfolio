"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { education, responsibility } from "../data";
import { gentleReveal, viewportConfig } from "./animations";

export default function About() {
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  const toggleMilestone = (idx: number) => {
    setExpandedIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="about"
      tabIndex={-1}
      className="py-28 sm:py-36 border-b border-[#e5e5ff]/[0.08]"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Concise Narrative (5 cols) */}
          <motion.div
            variants={gentleReveal}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={viewportConfig}
            className="lg:col-span-5"
          >
            <p className="font-mono-celestial text-xs uppercase tracking-[0.2em] text-[#a99bff] mb-3">
              About
            </p>
            <h2
              className="font-editorial font-normal tracking-[-0.02em] text-[#f1f0f5] leading-[1.08]"
              style={{ fontSize: "clamp(2.15rem, 1.5rem + 2vw, 3.15rem)" }}
            >
              Engineering, problem solving,{" "}
              <span className="italic text-[#a99bff]">and fine arts.</span>
            </h2>

            <div className="mt-7 space-y-5 text-[15px] leading-[1.8] text-[#939bb0] font-light">
              <p>
                I am pursuing a B.Tech in Computer Science and Business at the Indian Institute
                of Information Technology, Lucknow (2025–2029).
              </p>
              <p>
                My technical interests span full-stack software development, backend systems,
                blockchain applications, and algorithmic problem solving across competitive
                programming platforms.
              </p>
              <p>
                Beyond code, I am a member of{" "}
                <strong className="font-medium text-[#f1f0f5]">Utkrisht</strong>, the Fine Arts
                Society at IIIT Lucknow, helping organize cultural and fine arts events.
              </p>
            </div>
          </motion.div>

          {/* Right Education & Responsibility Index (6 cols, offset 1 col) */}
          <motion.div
            variants={gentleReveal}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={viewportConfig}
            className="lg:col-span-6 lg:col-start-7 space-y-10"
          >
            <div>
              <h3 className="font-mono-celestial text-xs uppercase tracking-[0.18em] text-[#939bb0] mb-5">
                Education
              </h3>

              <div className="relative pl-6 border-t border-b border-[#e5e5ff]/[0.08]">
                {/* Subtle scroll-triggered progression meridian */}
                <motion.div
                  aria-hidden="true"
                  initial={shouldReduceMotion ? false : { scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={viewportConfig}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  style={{ originY: 0 }}
                  className="absolute left-0 top-6 bottom-6 w-px bg-gradient-to-b from-[#a99bff]/65 via-[#e5e5ff]/25 to-[#e5e5ff]/10"
                />

                <div className="divide-y divide-[#e5e5ff]/[0.08]">
                  {education.map((edu, idx) => {
                    const isOpen = expandedIdx === idx;
                    return (
                      <div key={edu.institution} className="relative py-5">
                        <span
                          aria-hidden="true"
                          className={`absolute -left-[28px] top-7 h-2 w-2 rounded-full transition-all duration-300 ${
                            isOpen
                              ? "scale-125 bg-[#a99bff] shadow-[0_0_10px_rgba(169,155,255,0.85)]"
                              : idx === 0
                              ? "bg-[#a99bff]/85"
                              : "bg-[#e5e5ff]/45"
                          }`}
                        />

                        <button
                          type="button"
                          onClick={() => toggleMilestone(idx)}
                          aria-expanded={isOpen}
                          className="w-full text-left group cursor-pointer focus-visible:outline-offset-4"
                        >
                          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-4">
                            <h4 className="font-editorial text-xl sm:text-2xl font-medium text-[#f1f0f5] group-hover:text-[#a99bff] transition-colors">
                              {edu.institution}
                            </h4>
                            <span className="inline-flex items-center gap-2 font-mono-celestial text-xs text-[#a99bff] shrink-0">
                              <span>{edu.score}</span>
                              <ChevronDown
                                className={`h-3.5 w-3.5 text-[#939bb0] transition-transform duration-300 ${
                                  isOpen ? "rotate-180 text-[#a99bff]" : ""
                                }`}
                                aria-hidden="true"
                              />
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-[#939bb0] font-light">
                            {edu.degree} · {edu.period}
                          </p>
                        </button>

                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div
                              initial={shouldReduceMotion ? false : { opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={shouldReduceMotion ? undefined : { opacity: 0, height: 0 }}
                              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                              className="overflow-hidden"
                            >
                              <div className="pt-3 space-y-2">
                                {edu.highlight && (
                                  <p className="text-xs text-[#e5e5ff]/75 leading-relaxed font-light">
                                    {edu.highlight}
                                  </p>
                                )}
                                {"courses" in edu && edu.courses && (
                                  <p className="text-xs text-[#939bb0]/85 leading-relaxed font-light">
                                    Coursework: {edu.courses}
                                  </p>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-mono-celestial text-xs uppercase tracking-[0.18em] text-[#939bb0] mb-4">
                Position of Responsibility
              </h3>
              <div className="border-t border-b border-[#e5e5ff]/[0.08] py-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h4 className="font-editorial text-xl sm:text-2xl font-medium text-[#f1f0f5]">
                    {responsibility.role}
                  </h4>
                  <span className="font-mono-celestial text-xs text-[#939bb0]">
                    {responsibility.period}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#939bb0] font-light">
                  {responsibility.detail}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
