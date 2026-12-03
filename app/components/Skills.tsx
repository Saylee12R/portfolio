"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects, stackDetails, stackGroups } from "../data";
import { gentleReveal, viewportConfig } from "./animations";

type FilterCategory = "All" | (typeof stackGroups)[number]["category"];

export default function Skills() {
  const [categoryFilter, setCategoryFilter] = useState<FilterCategory>("All");
  const [selectedTech, setSelectedTech] = useState<string>("Spring Boot");
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeTech = hoveredTech ?? selectedTech;
  const activeMeta = stackDetails[activeTech];
  const connectedSet = new Set(activeMeta?.related ?? []);

  const visibleGroups =
    categoryFilter === "All"
      ? stackGroups
      : stackGroups.filter((g) => g.category === categoryFilter);

  const openProjectCase = (projectId: "apheresis" | "janmitra") => {
    const workEl = document.getElementById("work");
    if (workEl) {
      workEl.scrollIntoView({ behavior: shouldReduceMotion ? "auto" : "smooth" });
    }
    window.dispatchEvent(new CustomEvent("open-project-case", { detail: projectId }));
  };

  return (
    <section
      id="stack"
      tabIndex={-1}
      className="py-28 sm:py-36 border-b border-[#e5e5ff]/[0.08]"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <motion.div
          variants={gentleReveal}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={viewportConfig}
          className="mb-12 sm:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono-celestial text-xs uppercase tracking-[0.2em] text-[#a99bff] mb-3">
              Technologies
            </p>
            <h2
              className="font-editorial font-normal tracking-[-0.02em] text-[#f1f0f5]"
              style={{ fontSize: "clamp(2.15rem, 1.5rem + 2.2vw, 3.25rem)" }}
            >
              Technical Stack
            </h2>
          </div>

          {/* Minimal Category Filter Controls */}
          <div
            role="group"
            aria-label="Filter technologies by category"
            className="flex flex-wrap items-center gap-x-5 gap-y-2"
          >
            {(["All", ...stackGroups.map((g) => g.category)] as const).map((cat) => {
              const isSelected = categoryFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setCategoryFilter(cat)}
                  className={`font-mono-celestial text-xs tracking-wide pb-1 border-b transition-colors cursor-pointer min-h-[34px] ${
                    isSelected
                      ? "text-[#a99bff] border-[#a99bff]"
                      : "text-[#939bb0] border-transparent hover:text-[#f1f0f5]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </motion.div>

        <div
          className={`grid gap-12 lg:gap-10 border-t border-[#e5e5ff]/[0.08] pt-12 ${
            visibleGroups.length === 1
              ? "grid-cols-1 sm:grid-cols-2"
              : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {visibleGroups.map((group) => (
            <div key={group.category}>
              <h3 className="font-mono-celestial text-xs uppercase tracking-[0.18em] text-[#a99bff] mb-5">
                {group.category}
              </h3>
              <ul className="space-y-2 text-[15px] font-light">
                {group.items.map((tech) => {
                  const isActive = activeTech === tech;
                  const isConnected = connectedSet.has(tech);
                  const isDimmed = Boolean(activeTech) && !isActive && !isConnected;
                  return (
                    <li key={tech} className="relative flex items-center">
                      <button
                        type="button"
                        onClick={() => setSelectedTech(tech)}
                        onPointerEnter={() => setHoveredTech(tech)}
                        onPointerLeave={() => setHoveredTech(null)}
                        aria-pressed={selectedTech === tech}
                        className={`group inline-flex items-center gap-2.5 text-left py-0.5 transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "text-[#a99bff] font-normal translate-x-1"
                            : isConnected
                            ? "text-[#e5e5ff] translate-x-0.5"
                            : isDimmed
                            ? "text-[#939bb0]/65 hover:text-[#f1f0f5]"
                            : "text-[#f1f0f5]/90 hover:text-[#f1f0f5]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${
                            isActive
                              ? "scale-125 bg-[#a99bff] shadow-[0_0_10px_rgba(169,155,255,0.9)]"
                              : isConnected
                              ? "scale-100 bg-[#e5e5ff]/85 shadow-[0_0_6px_rgba(229,229,255,0.5)]"
                              : "scale-50 bg-[#e5e5ff]/20 opacity-0 group-hover:opacity-70 group-hover:scale-75"
                          }`}
                        />
                        <span>{tech}</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>

        {/* Quiet Editorial Ecosystem Detail Strip */}
        {activeMeta && (
          <div
            aria-live="polite"
            className="mt-12 border-t border-[#e5e5ff]/[0.08] pt-7"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTech}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -3 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col lg:flex-row lg:items-baseline justify-between gap-6"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-baseline gap-3">
                    <span className="font-editorial text-2xl text-[#f1f0f5]">
                      {activeTech}
                    </span>
                    <span className="font-mono-celestial text-[11px] uppercase tracking-[0.14em] text-[#a99bff]">
                      {activeMeta.category}
                    </span>
                  </div>
                  <p className="mt-2 text-sm text-[#939bb0] font-light leading-relaxed">
                    {activeMeta.role}
                  </p>
                </div>

                <div className="flex flex-col sm:items-end gap-2.5 shrink-0">
                  {activeMeta.projects.length > 0 && (
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-mono-celestial text-[11px] uppercase tracking-[0.12em] text-[#939bb0]">
                        Projects:
                      </span>
                      {activeMeta.projects.map((pid) => {
                        const proj = projects.find((p) => p.id === pid);
                        if (!proj) return null;
                        return (
                          <button
                            key={pid}
                            type="button"
                            onClick={() => openProjectCase(pid)}
                            className="inline-flex items-center gap-1 text-xs font-mono-celestial text-[#e5e5ff] border-b border-[#a99bff]/45 pb-0.5 hover:text-[#a99bff] hover:border-[#a99bff] transition-colors cursor-pointer"
                          >
                            <span>{proj.title}</span>
                            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                          </button>
                        );
                      })}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono-celestial text-[11px] text-[#939bb0]">
                      Connected:
                    </span>
                    {activeMeta.related.map((rel) => (
                      <button
                        key={rel}
                        type="button"
                        onClick={() => setSelectedTech(rel)}
                        className="font-mono-celestial text-[11px] text-[#939bb0] hover:text-[#a99bff] transition-colors cursor-pointer px-1.5 py-0.5 rounded border border-[#e5e5ff]/10 hover:border-[#a99bff]/40"
                      >
                        {rel}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        )}
      </div>
    </section>
  );
}
