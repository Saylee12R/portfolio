"use client";

import { useState, useRef, useEffect } from "react";
import { ArrowLeftRight, ArrowUpRight, Layers, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects, type CelestialProject } from "../data";
import { gentleReveal, viewportConfig } from "./animations";

type PlatePointer = { x: number; y: number; active: boolean };

function usePlateMotion(shouldReduceMotion: boolean | null) {
  const [pointer, setPointer] = useState<PlatePointer>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  const onPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (shouldReduceMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (e.clientX - rect.left) / (rect.width || 1)));
    const y = Math.max(0, Math.min(1, (e.clientY - rect.top) / (rect.height || 1)));
    setPointer({ x, y, active: true });
  };

  const onPointerLeave = () => {
    setPointer({ x: 0.5, y: 0.5, active: false });
  };

  const rx = shouldReduceMotion || !pointer.active ? 0 : (0.5 - pointer.y) * 4;
  const ry = shouldReduceMotion || !pointer.active ? 0 : (pointer.x - 0.5) * 4.5;

  return { pointer, onPointerMove, onPointerLeave, rx, ry };
}

function ApheresisCelestialPlate({ onOpen }: { onOpen: () => void }) {
  const shouldReduceMotion = useReducedMotion();
  const { pointer, onPointerMove, onPointerLeave, rx, ry } =
    usePlateMotion(shouldReduceMotion);
  const [hoveredLayer, setHoveredLayer] = useState<string | null>(null);

  const architectureLayers = [
    {
      index: "I",
      layer: "Security & Access",
      detail: "JWT authentication, role-based access control & AES encryption",
    },
    {
      index: "II",
      layer: "Core Operations",
      detail: "Donor tracking, eligibility verification & real-time inventory monitoring",
    },
    {
      index: "III",
      layer: "Emergency & Guidance",
      detail: "Donation camp coordination, urgent requests & Gemini AI chatbot",
    },
  ];

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        onPointerLeave();
        setHoveredLayer(null);
      }}
      aria-label="Open Apheresis interactive case study"
      style={{
        transform: `perspective(960px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, ${
          pointer.active && !shouldReduceMotion ? -4 : 0
        }px, 0)`,
      }}
      className="group relative w-full text-left rounded-xl border border-[#e5e5ff]/10 bg-[#0c1122] p-7 sm:p-10 overflow-hidden transition-[border-color,transform,box-shadow] duration-300 ease-out hover:border-[#fb7185]/35 hover:shadow-[0_24px_60px_rgba(4,6,16,0.55)] cursor-pointer"
    >
      {/* Restrained red/coral healthcare atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full opacity-75 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle, rgba(251, 113, 133, 0.14), rgba(169, 155, 255, 0.05) 48%, transparent 72%)",
        }}
      />

      {/* Pointer-following subtle atmospheric light */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${pointer.x * 100}% ${
              pointer.y * 100
            }%, rgba(251, 113, 133, 0.11), transparent 68%)`,
          }}
        />
      )}

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#e5e5ff]/10 pb-4 mb-7">
          <span className="inline-flex items-center gap-2 font-mono-celestial text-[11px] uppercase tracking-[0.16em] text-[#fb7185]">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-[#fb7185] ${
                shouldReduceMotion ? "" : "animate-pulse"
              }`}
              aria-hidden="true"
            />
            <span>Healthcare Infrastructure</span>
          </span>

          {/* Quiet animated vital telemetry pulse line */}
          <div className="flex items-center gap-3">
            <svg
              aria-hidden="true"
              width="58"
              height="16"
              viewBox="0 0 58 16"
              className="hidden sm:block opacity-65 group-hover:opacity-100 transition-opacity duration-300"
            >
              <path
                d="M0 9 L14 9 L18 4 L22 14 L26 2 L31 11 L35 9 L58 9"
                fill="none"
                stroke="#fb7185"
                strokeWidth="1.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span className="font-mono-celestial text-[11px] text-[#939bb0] group-hover:text-[#f1f0f5] transition-colors">
              Inspect Case Study ↗
            </span>
          </div>
        </div>

        <div className="space-y-4">
          {architectureLayers.map((item, idx) => {
            const isLayerHot = hoveredLayer === item.index;
            const depthShift =
              pointer.active && !shouldReduceMotion
                ? (pointer.x - 0.5) * (idx + 1) * 2.5
                : 0;
            return (
              <div
                key={item.index}
                onPointerEnter={() => setHoveredLayer(item.index)}
                onPointerLeave={() => setHoveredLayer(null)}
                style={{
                  transform: `translate3d(${depthShift}px, 0, 0)`,
                }}
                className={`rounded-lg border p-4 sm:p-5 flex items-baseline gap-4 transition-[border-color,background-color,transform] duration-300 ${
                  isLayerHot
                    ? "border-[#fb7185]/35 bg-[#10182b]/95"
                    : "border-[#e5e5ff]/[0.07] bg-[#10182b]/70 group-hover:border-[#fb7185]/20"
                }`}
              >
                <span className="font-editorial italic text-lg text-[#fb7185] shrink-0">
                  {item.index}.
                </span>
                <div>
                  <h4 className="text-sm font-medium text-[#f1f0f5]">
                    {item.layer}
                  </h4>
                  <p className="mt-1 text-xs sm:text-sm text-[#939bb0] font-light leading-relaxed">
                    {item.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </button>
  );
}

function JanMitraCelestialPlate({ onOpen }: { onOpen: () => void }) {
  const shouldReduceMotion = useReducedMotion();
  const { pointer, onPointerMove, onPointerLeave, rx, ry } =
    usePlateMotion(shouldReduceMotion);
  const [hoveredStep, setHoveredStep] = useState<string | null>(null);

  const workflowPillars = [
    {
      index: "01",
      title: "Rule-Based Eligibility Engine",
      detail: "Deterministic scheme matching backed by myScheme real-world data",
    },
    {
      index: "02",
      title: "Citizen Workspace",
      detail: "Personalized scheme recommendations, saved schemes, checklists & tracking",
    },
    {
      index: "03",
      title: "Conversational Assistance",
      detail: "Gemini AI translating complex scheme criteria into clear guidance",
    },
  ];

  return (
    <button
      type="button"
      onClick={onOpen}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        onPointerLeave();
        setHoveredStep(null);
      }}
      aria-label="Open JanMitra interactive case study"
      style={{
        transform: `perspective(960px) rotateX(${rx}deg) rotateY(${ry}deg) translate3d(0, ${
          pointer.active && !shouldReduceMotion ? -4 : 0
        }px, 0)`,
      }}
      className="group relative w-full text-left rounded-xl border border-[#e5e5ff]/10 bg-[#0c1122] p-7 sm:p-10 overflow-hidden transition-[border-color,transform,box-shadow] duration-300 ease-out hover:border-[#38bdf8]/35 hover:shadow-[0_24px_60px_rgba(4,6,16,0.55)] cursor-pointer"
    >
      {/* Restrained blue/emerald civic technology atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-16 -bottom-16 h-64 w-64 rounded-full opacity-75 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background:
            "radial-gradient(circle, rgba(56, 189, 248, 0.13), rgba(52, 211, 153, 0.08) 45%, transparent 72%)",
        }}
      />

      {/* Pointer-following civic glow */}
      {!shouldReduceMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: pointer.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${pointer.x * 100}% ${
              pointer.y * 100
            }%, rgba(56, 189, 248, 0.11), rgba(52, 211, 153, 0.05) 45%, transparent 70%)`,
          }}
        />
      )}

      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e5e5ff]/10 pb-4 mb-7">
          <span className="inline-flex items-center gap-2 font-mono-celestial text-[11px] uppercase tracking-[0.16em] text-[#38bdf8]">
            <span
              className={`h-1.5 w-1.5 rounded-full bg-[#34d399] ${
                shouldReduceMotion ? "" : "animate-pulse"
              }`}
              aria-hidden="true"
            />
            <span>Civic Intelligence Flow</span>
          </span>
          <span className="font-mono-celestial text-[11px] text-[#939bb0] group-hover:text-[#f1f0f5] transition-colors">
            Inspect Case Study ↗
          </span>
        </div>

        <div className="relative pl-4 sm:pl-5">
          {/* Vertical civic routing meridian + animated signal pulse */}
          <div
            aria-hidden="true"
            className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-[#38bdf8]/45 via-[#34d399]/35 to-transparent"
          >
            <span className="signal-travel absolute -left-[2px] top-0 h-1.5 w-1.5 rounded-full bg-[#34d399] shadow-[0_0_8px_rgba(52,211,153,0.85)] opacity-0" />
          </div>

          <div className="divide-y divide-[#e5e5ff]/[0.08]">
            {workflowPillars.map((step, idx) => {
              const isHot = hoveredStep === step.index;
              const depthShift =
                pointer.active && !shouldReduceMotion
                  ? (pointer.x - 0.5) * (idx + 1) * 2.2
                  : 0;
              return (
                <div
                  key={step.index}
                  onPointerEnter={() => setHoveredStep(step.index)}
                  onPointerLeave={() => setHoveredStep(null)}
                  style={{
                    transform: `translate3d(${depthShift}px, 0, 0)`,
                  }}
                  className={`py-4 first:pt-0 last:pb-0 flex items-baseline gap-4 transition-[transform,opacity] duration-300 ${
                    hoveredStep && !isHot ? "opacity-75" : "opacity-100"
                  }`}
                >
                  <span className="font-mono-celestial text-xs text-[#34d399] shrink-0">
                    {step.index}
                  </span>
                  <div>
                    <h4 className="text-sm font-medium text-[#f1f0f5]">
                      {step.title}
                    </h4>
                    <p className="mt-1 text-xs sm:text-sm text-[#939bb0] font-light leading-relaxed">
                      {step.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </button>
  );
}

type CaseTab = "overview" | "architecture" | "stack";

export default function Projects() {
  const [selectedProject, setSelectedProject] =
    useState<CelestialProject | null>(null);
  const [activeTab, setActiveTab] = useState<CaseTab>("overview");
  const [activeArchIdx, setActiveArchIdx] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const openProjectModal = (project: CelestialProject) => {
    setSelectedProject(project);
    setActiveTab("overview");
    setActiveArchIdx(0);
  };

  const switchProjectModal = () => {
    if (!selectedProject) return;
    const next = projects.find((p) => p.id !== selectedProject.id);
    if (next) {
      setSelectedProject(next);
      setActiveArchIdx(0);
    }
  };

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (selectedProject && !dialog.open) {
      dialog.showModal();
    }
  }, [selectedProject]);

  // Allow Command Palette to open a specific project case study
  useEffect(() => {
    const onOpenProject = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      const found = projects.find((p) => p.id === id);
      if (found) {
        setSelectedProject(found);
        setActiveTab("overview");
        setActiveArchIdx(0);
      }
    };
    window.addEventListener("open-project-case", onOpenProject);
    return () => window.removeEventListener("open-project-case", onOpenProject);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedProject(null);
      setActiveTab("overview");
      setActiveArchIdx(0);
    };
    dialog.addEventListener("close", handleClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", handleClose);
    }

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close();
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const accentHex =
    selectedProject?.id === "apheresis" ? "#fb7185" : "#38bdf8";
  const secondaryAccentHex =
    selectedProject?.id === "apheresis" ? "#fb7185" : "#34d399";
  const otherProject = selectedProject
    ? projects.find((p) => p.id !== selectedProject.id)
    : undefined;
  const activeArchNode = selectedProject
    ? selectedProject.architecture[activeArchIdx] ?? selectedProject.architecture[0]
    : undefined;

  return (
    <section
      id="work"
      tabIndex={-1}
      className="py-28 sm:py-36 border-b border-[#e5e5ff]/[0.08]"
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Heading */}
        <motion.div
          variants={gentleReveal}
          initial={shouldReduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={viewportConfig}
          className="mb-20 sm:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="font-mono-celestial text-xs uppercase tracking-[0.2em] text-[#a99bff] mb-3">
              Selected Worlds
            </p>
            <h2
              className="font-editorial font-normal tracking-[-0.02em] text-[#f1f0f5]"
              style={{ fontSize: "clamp(2.25rem, 1.5rem + 2.4vw, 3.5rem)" }}
            >
              Featured Projects
            </h2>
          </div>

          <p className="max-w-sm text-sm text-[#939bb0] leading-relaxed font-light">
            Two full-stack systems built with security, thoughtful architecture, and AI-assisted
            clarity. Select either plate to open its case study.
          </p>
        </motion.div>

        {/* Project Compositions */}
        <div className="space-y-32 sm:space-y-40">
          {projects.map((project, idx) => {
            const reversed = idx === 1;
            const isApheresis = project.id === "apheresis";

            return (
              <motion.article
                key={project.id}
                variants={gentleReveal}
                initial={shouldReduceMotion ? false : "hidden"}
                whileInView="show"
                viewport={viewportConfig}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center"
              >
                {/* Interactive Architectural Preview (7 cols) */}
                <div
                  className={`lg:col-span-7 ${
                    reversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  {isApheresis ? (
                    <ApheresisCelestialPlate onOpen={() => openProjectModal(project)} />
                  ) : (
                    <JanMitraCelestialPlate onOpen={() => openProjectModal(project)} />
                  )}
                </div>

                {/* Editorial Case Details (5 cols) */}
                <div
                  className={`lg:col-span-5 ${
                    reversed ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  <p className="font-mono-celestial text-[11px] uppercase tracking-[0.16em] text-[#939bb0] mb-3">
                    <span
                      style={{ color: isApheresis ? "#fb7185" : "#38bdf8" }}
                    >
                      {project.index}
                    </span>{" "}
                    · {project.period}
                  </p>

                  <h3 className="font-editorial text-4xl sm:text-[46px] font-medium tracking-tight text-[#f1f0f5] leading-none">
                    {project.title}
                  </h3>
                  <p
                    className="mt-2 font-editorial italic text-xl"
                    style={{ color: isApheresis ? "#fb7185" : "#34d399" }}
                  >
                    {project.subtitle}
                  </p>

                  <p className="mt-6 text-[15px] leading-[1.75] text-[#939bb0] font-light">
                    {project.description}
                  </p>

                  <ul
                    className="mt-6 space-y-2 border-l pl-4 text-sm text-[#f1f0f5]/90 font-light"
                    style={{
                      borderColor: isApheresis
                        ? "rgba(251, 113, 133, 0.35)"
                        : "rgba(56, 189, 248, 0.35)",
                    }}
                  >
                    {project.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>

                  <p className="mt-6 font-mono-celestial text-xs leading-relaxed text-[#939bb0]">
                    {project.tech.join(" · ")}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-6 text-sm">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="celestial-link-underline group inline-flex items-center gap-1.5 font-medium text-[#f1f0f5] border-b border-[#e5e5ff]/35 pb-0.5 hover:text-[#a99bff] hover:border-transparent transition-colors"
                    >
                      <span>{project.githubLabel}</span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>

                    <button
                      type="button"
                      onClick={() => openProjectModal(project)}
                      className="celestial-link-underline text-[#939bb0] border-b border-[#e5e5ff]/15 pb-0.5 hover:text-[#a99bff] hover:border-transparent transition-colors cursor-pointer"
                    >
                      Case Study
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Native <dialog> Interactive Case Study Explorer */}
      <dialog
        ref={dialogRef}
        aria-labelledby="celestial-case-title"
        {...({ closedby: "any" } as Record<string, string>)}
        className="celestial-dialog"
      >
        {selectedProject && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#e5e5ff]/10 pb-4">
              <div>
                <p
                  className="font-mono-celestial text-xs uppercase tracking-[0.16em]"
                  style={{ color: accentHex }}
                >
                  Project {selectedProject.index} · {selectedProject.period}
                </p>
                <h1
                  id="celestial-case-title"
                  className="mt-1 font-editorial text-2xl sm:text-3xl font-medium text-[#f1f0f5]"
                >
                  {selectedProject.title} — {selectedProject.subtitle}
                </h1>
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                aria-label="Close case study"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e5e5ff]/15 text-[#f1f0f5] hover:border-[#a99bff] hover:text-[#a99bff] transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Interactive Section Switcher */}
            <div
              role="tablist"
              aria-label="Case study sections"
              className="mt-4 flex flex-wrap items-center gap-2 border-b border-[#e5e5ff]/10 pb-3"
            >
              {(
                [
                  { id: "overview", label: "Overview & Problem" },
                  { id: "architecture", label: "Architecture" },
                  { id: "stack", label: "Features & Stack" },
                ] as const
              ).map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`rounded-full px-3.5 py-1.5 font-mono-celestial text-[11px] uppercase tracking-[0.12em] transition-colors cursor-pointer min-h-[34px] ${
                      isSelected
                        ? "bg-[#a99bff]/15 text-[#f1f0f5] border border-[#a99bff]/45"
                        : "text-[#939bb0] hover:text-[#f1f0f5] border border-transparent"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={`${selectedProject.id}-${activeTab}`}
                initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="mt-5 space-y-5"
              >
                {activeTab === "overview" && (
                  <>
                    <div>
                      <h2 className="font-mono-celestial text-xs uppercase tracking-[0.16em] text-[#939bb0] mb-2">
                        Problem Statement
                      </h2>
                      <p className="text-[15px] text-[#f1f0f5]/85 leading-relaxed font-light">
                        {selectedProject.problem}
                      </p>
                    </div>

                    <div>
                      <h2 className="font-mono-celestial text-xs uppercase tracking-[0.16em] text-[#939bb0] mb-2">
                        Solution Summary
                      </h2>
                      <p className="text-[15px] text-[#f1f0f5]/90 leading-relaxed font-light">
                        {selectedProject.description}
                      </p>
                    </div>

                    <div className="rounded-lg border border-[#e5e5ff]/10 bg-[#080b18]/80 p-4">
                      <p className="font-mono-celestial text-[11px] uppercase tracking-[0.14em] text-[#939bb0] mb-3">
                        Key Capabilities
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm text-[#f1f0f5]/90 font-light">
                        {selectedProject.features.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: secondaryAccentHex }}
                            />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                {activeTab === "architecture" && (
                  <>
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <h2 className="font-mono-celestial text-xs uppercase tracking-[0.16em] text-[#939bb0] flex items-center gap-1.5">
                          <Layers className="h-3.5 w-3.5 text-[#a99bff]" aria-hidden="true" />
                          <span>System Architecture Flow</span>
                        </h2>
                        <span className="font-mono-celestial text-[11px] text-[#939bb0]">
                          Select a layer
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        {selectedProject.architecture.map((node, idx) => {
                          const selected = idx === activeArchIdx;
                          return (
                            <button
                              key={node.id}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setActiveArchIdx(idx)}
                              className={`text-left rounded-lg border p-3.5 transition-colors cursor-pointer ${
                                selected
                                  ? "border-[#a99bff]/55 bg-[#10182b]"
                                  : "border-[#e5e5ff]/10 bg-[#080b18]/75 hover:border-[#e5e5ff]/25"
                              }`}
                            >
                              <p
                                className="font-mono-celestial text-[10px] uppercase tracking-[0.14em]"
                                style={{ color: selected ? accentHex : "#939bb0" }}
                              >
                                {node.layer}
                              </p>
                              <p className="mt-1 text-sm font-medium text-[#f1f0f5]">
                                {node.label}
                              </p>
                            </button>
                          );
                        })}
                      </div>

                      {activeArchNode && (
                        <div className="mt-3 rounded-lg border border-[#e5e5ff]/10 bg-[#080b18]/85 p-4">
                          <p className="text-sm text-[#f1f0f5]/90 font-light leading-relaxed">
                            {activeArchNode.summary}
                          </p>
                          <p className="mt-2 font-mono-celestial text-[11px] text-[#a99bff]">
                            Components: {activeArchNode.stack.join(" · ")}
                          </p>
                        </div>
                      )}
                    </div>

                    <div>
                      <h2 className="font-mono-celestial text-xs uppercase tracking-[0.16em] text-[#939bb0] mb-3">
                        Technical Implementation
                      </h2>
                      <ul className="space-y-3 border-l border-[#a99bff]/30 pl-5">
                        {selectedProject.implementation.map((step) => (
                          <li
                            key={step}
                            className="text-sm text-[#f1f0f5]/90 leading-relaxed font-light"
                          >
                            {step}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                )}

                {activeTab === "stack" && (
                  <>
                    <div className="rounded-lg border border-[#e5e5ff]/10 bg-[#080b18]/80 p-4">
                      <h2 className="font-mono-celestial text-xs uppercase tracking-[0.16em] text-[#939bb0] mb-3">
                        Important Features
                      </h2>
                      <ul className="space-y-2.5 text-sm text-[#f1f0f5]/90 font-light">
                        {selectedProject.features.map((f) => (
                          <li key={f} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 rounded-full shrink-0"
                              style={{ backgroundColor: secondaryAccentHex }}
                            />
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h2 className="font-mono-celestial text-xs uppercase tracking-[0.16em] text-[#939bb0] mb-3">
                        Technology Stack
                      </h2>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tech.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[#a99bff]/30 bg-[#10182b]/80 px-3 py-1 font-mono-celestial text-xs text-[#e5e5ff]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#e5e5ff]/10 pt-4">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#a99bff] px-5 py-2.5 text-xs font-medium text-[#080b18] hover:bg-[#e5e5ff] transition-colors"
                >
                  <span>{selectedProject.githubLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>

                {otherProject && (
                  <button
                    type="button"
                    onClick={switchProjectModal}
                    className="inline-flex items-center gap-1.5 font-mono-celestial text-xs text-[#939bb0] hover:text-[#a99bff] transition-colors cursor-pointer min-h-[36px]"
                  >
                    <ArrowLeftRight className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Explore {otherProject.title}</span>
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => dialogRef.current?.close()}
                className="text-xs font-mono-celestial text-[#939bb0] hover:text-[#f1f0f5] cursor-pointer"
              >
                Close [Esc]
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
