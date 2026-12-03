"use client";

import { useState, useRef } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { achievements } from "../data";
import { gentleReveal, viewportConfig } from "./animations";

// Constellation star coordinates matching the 7 milestones (indices 0..6)
const CONSTELLATION_NODES = [
  { x: 44, y: 42, r: 4.2, links: [1, 2, 6] },
  { x: 118, y: 28, r: 3.8, links: [0, 2, 3] },
  { x: 96, y: 84, r: 3.6, links: [0, 1, 3, 4] },
  { x: 176, y: 66, r: 3.4, links: [1, 2, 4, 5] },
  { x: 224, y: 46, r: 3.2, links: [2, 3, 5] },
  { x: 238, y: 118, r: 3.0, links: [3, 4, 6] },
  { x: 144, y: 136, r: 3.8, links: [0, 2, 5] },
] as const;

const CONSTELLATION_EDGES: [number, number][] = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 3],
  [2, 6],
  [3, 4],
  [3, 5],
  [4, 5],
  [5, 6],
];

export default function Achievements() {
  const [selectedIdx, setSelectedIdx] = useState<number>(0);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [proximityIdx, setProximityIdx] = useState<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const activeIdx = hoveredIdx ?? proximityIdx ?? selectedIdx;
  const activeNode = CONSTELLATION_NODES[activeIdx];
  const activeAchievement = achievements[activeIdx];

  const handleSvgPointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse" || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const sx = ((e.clientX - rect.left) / (rect.width || 1)) * 280;
    const sy = ((e.clientY - rect.top) / (rect.height || 1)) * 168;

    let closest: number | null = null;
    let bestDist = 42;
    CONSTELLATION_NODES.forEach((node, idx) => {
      const dist = Math.hypot(node.x - sx, node.y - sy);
      if (dist < bestDist) {
        bestDist = dist;
        closest = idx;
      }
    });
    setProximityIdx(closest);
  };

  return (
    <section
      id="achievements"
      tabIndex={-1}
      className="py-28 sm:py-36 border-b border-[#e5e5ff]/[0.08]"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Title & Interactive Constellation Map (4 cols) */}
          <motion.div
            variants={gentleReveal}
            initial={shouldReduceMotion ? false : "hidden"}
            whileInView="show"
            viewport={viewportConfig}
            className="lg:col-span-4 lg:sticky lg:top-28"
          >
            <p className="font-mono-celestial text-xs uppercase tracking-[0.2em] text-[#a99bff] mb-3">
              Constellation
            </p>
            <h2
              className="font-editorial font-normal tracking-[-0.02em] text-[#f1f0f5] leading-[1.08]"
              style={{ fontSize: "clamp(2.15rem, 1.5rem + 2.1vw, 3.2rem)" }}
            >
              Milestones &amp;{" "}
              <span className="italic text-[#a99bff]">Recognition</span>
            </h2>
            <p className="mt-4 text-sm text-[#939bb0] leading-relaxed font-light max-w-xs">
              Competitive programming ratings, national hackathons, and open-source rankings charted
              in sequence.
            </p>

            {/* Minimal Interactive Star Constellation */}
            <div className="mt-8 max-w-xs">
              <svg
                ref={svgRef}
                viewBox="0 0 280 168"
                role="group"
                aria-label="Interactive achievement constellation map"
                onPointerMove={handleSvgPointerMove}
                onPointerLeave={() => setProximityIdx(null)}
                className="w-full h-auto overflow-visible select-none"
              >
                {CONSTELLATION_EDGES.map(([a, b]) => {
                  const nodeA = CONSTELLATION_NODES[a];
                  const nodeB = CONSTELLATION_NODES[b];
                  const isConnected = activeIdx === a || activeIdx === b;
                  return (
                    <line
                      key={`${a}-${b}`}
                      x1={nodeA.x}
                      y1={nodeA.y}
                      x2={nodeB.x}
                      y2={nodeB.y}
                      stroke={isConnected ? "#a99bff" : "#e5e5ff"}
                      strokeOpacity={isConnected ? 0.65 : 0.14}
                      strokeWidth={isConnected ? 1.15 : 0.75}
                      strokeDasharray={isConnected ? undefined : "2 4"}
                      className="transition-[stroke-opacity,stroke,stroke-width] duration-300"
                    />
                  );
                })}

                {CONSTELLATION_NODES.map((node, idx) => {
                  const ach = achievements[idx];
                  const isActive = idx === activeIdx;
                  const isLinked = activeNode.links.includes(idx as never);
                  return (
                    <g key={ach.title}>
                      {/* Interactive touch/click hit target */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={16}
                        fill="transparent"
                        role="button"
                        tabIndex={0}
                        aria-label={`Inspect ${ach.title}: ${ach.rank}`}
                        aria-pressed={selectedIdx === idx}
                        onClick={() => setSelectedIdx(idx)}
                        onPointerEnter={() => setHoveredIdx(idx)}
                        onPointerLeave={() => setHoveredIdx(null)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setSelectedIdx(idx);
                          }
                        }}
                        className="cursor-pointer outline-none focus-visible:stroke-[#a99bff]"
                      />

                      {/* Subtle orbital ring on active or adjacent linked stars */}
                      {(isActive || isLinked) && (
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isActive ? node.r + 6 : node.r + 3.5}
                          fill="none"
                          stroke="#a99bff"
                          strokeOpacity={isActive ? 0.5 : 0.22}
                          strokeWidth="0.9"
                          className="pointer-events-none transition-all duration-300"
                        />
                      )}

                      {/* Star core */}
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r={isActive ? node.r + 1.2 : isLinked ? node.r + 0.4 : node.r - 0.3}
                        fill={isActive || idx < 3 ? "#a99bff" : "#e5e5ff"}
                        fillOpacity={isActive ? 1 : isLinked ? 0.85 : 0.5}
                        className="pointer-events-none transition-all duration-300"
                      />

                      {/* Subtle Roman magnitude label */}
                      <text
                        x={node.x + 7}
                        y={node.y - 6}
                        fill={isActive ? "#e5e5ff" : "#939bb0"}
                        fillOpacity={isActive ? 0.95 : 0.55}
                        fontSize="8.5"
                        fontFamily="var(--font-mono), monospace"
                        className="pointer-events-none transition-opacity duration-300"
                      >
                        {ach.magnitude}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Active Constellation Node Readout */}
              <div aria-live="polite" className="mt-3 border-t border-[#e5e5ff]/10 pt-3 min-h-[76px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAchievement.title}
                    initial={shouldReduceMotion ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={shouldReduceMotion ? undefined : { opacity: 0, y: -3 }}
                    transition={{ duration: 0.2 }}
                  >
                    <p className="font-mono-celestial text-[11px] text-[#a99bff]">
                      {activeAchievement.magnitude} · {activeAchievement.rank}
                    </p>
                    <p className="mt-1 font-editorial text-lg text-[#f1f0f5]">
                      {activeAchievement.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#939bb0] font-light leading-relaxed">
                      {activeAchievement.detail}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>

          {/* Right Constellation Star-Line List (8 cols) */}
          <div className="lg:col-span-8 relative pl-7 sm:pl-9 border-l border-[#e5e5ff]/15 space-y-10">
            {achievements.map((item, idx) => {
              const isActive = idx === activeIdx;
              const isConnected = activeNode.links.includes(idx as never);
              return (
                <div
                  key={item.title}
                  onPointerEnter={() => setHoveredIdx(idx)}
                  onPointerLeave={() => setHoveredIdx(null)}
                  className={`relative group pb-8 border-b border-[#e5e5ff]/[0.07] last:border-b-0 last:pb-0 transition-opacity duration-300 ${
                    isActive || isConnected ? "opacity-100" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  {/* Delicate celestial star marker along the vertical meridian */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[35px] sm:-left-[43px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#080b18]"
                  >
                    <span
                      className={`h-2 w-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "scale-150 bg-[#a99bff] shadow-[0_0_14px_rgba(169,155,255,0.95)]"
                          : isConnected
                          ? "scale-110 bg-[#e5e5ff] shadow-[0_0_10px_rgba(169,155,255,0.6)]"
                          : idx < 3
                          ? "bg-[#a99bff] shadow-[0_0_12px_rgba(169,155,255,0.75)]"
                          : "bg-[#e5e5ff]/80 shadow-[0_0_8px_rgba(229,229,255,0.5)]"
                      }`}
                    />
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedIdx(idx)}
                    aria-pressed={selectedIdx === idx}
                    className="w-full text-left cursor-pointer focus-visible:outline-offset-4"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 sm:gap-6">
                      <div className="flex items-baseline gap-3">
                        <span
                          className={`font-mono-celestial text-[11px] shrink-0 transition-colors ${
                            isActive ? "text-[#a99bff]" : "text-[#939bb0]"
                          }`}
                        >
                          {item.magnitude}
                        </span>
                        <h3
                          className={`font-editorial text-2xl sm:text-[27px] font-medium transition-colors ${
                            isActive ? "text-[#e5e5ff]" : "text-[#f1f0f5]"
                          }`}
                        >
                          {item.title}
                        </h3>
                      </div>

                      <span className="text-sm font-medium text-[#a99bff] sm:shrink-0 sm:text-right">
                        {item.rank}
                      </span>
                    </div>

                    <p className="mt-2 text-sm text-[#939bb0] font-light leading-relaxed">
                      {item.detail}
                    </p>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
