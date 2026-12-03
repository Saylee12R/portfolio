"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Compass,
  Copy,
  FileText,
  Layers,
  Mail,
  Search,
  Sparkles,
  Trophy,
  User,
  X,
} from "lucide-react";
import { personal } from "../data";

type CommandAction =
  | { kind: "scroll"; target: string }
  | { kind: "project"; projectId: string }
  | { kind: "external"; url: string }
  | { kind: "copy-email" };

type PaletteCommand = {
  id: string;
  label: string;
  hint: string;
  keywords: string;
  effect: CommandAction;
};

const PALETTE_COMMANDS: PaletteCommand[] = [
  {
    id: "work",
    label: "Projects",
    hint: "Apheresis & JanMitra",
    keywords: "work projects apheresis janmitra portfolio",
    effect: { kind: "scroll", target: "work" },
  },
  {
    id: "achievements",
    label: "Achievements",
    hint: "Flipkart GRiD, GSSoC, CP Ratings",
    keywords: "achievements awards codechef leetcode codeforces icpc flipkart gssoc jee",
    effect: { kind: "scroll", target: "achievements" },
  },
  {
    id: "stack",
    label: "Stack",
    hint: "Languages, Frameworks, Blockchain, Tools",
    keywords: "stack skills technologies java spring boot react python solidity",
    effect: { kind: "scroll", target: "stack" },
  },
  {
    id: "about",
    label: "About",
    hint: "IIIT Lucknow & Utkrisht Fine Arts",
    keywords: "about education iiit lucknow gpa utkrisht bio",
    effect: { kind: "scroll", target: "about" },
  },
  {
    id: "contact",
    label: "Contact",
    hint: "Email & Social Links",
    keywords: "contact email message hire internship",
    effect: { kind: "scroll", target: "contact" },
  },
  {
    id: "apheresis",
    label: "Inspect Apheresis",
    hint: "Blood Bank Management System",
    keywords: "apheresis blood bank spring boot jwt aes gemini",
    effect: { kind: "project", projectId: "apheresis" },
  },
  {
    id: "janmitra",
    label: "Inspect JanMitra",
    hint: "AI-Powered Government Scheme Assistant",
    keywords: "janmitra schemes civic india nextjs fastapi gemini myscheme",
    effect: { kind: "project", projectId: "janmitra" },
  },
  {
    id: "resume",
    label: "Resume",
    hint: "Open PDF in new tab",
    keywords: "resume cv pdf download",
    effect: { kind: "external", url: personal.resume },
  },
  {
    id: "copy-email",
    label: `Copy Email (${personal.email})`,
    hint: "Clipboard",
    keywords: "copy email mailto contact",
    effect: { kind: "copy-email" },
  },
  {
    id: "github",
    label: "GitHub (@Saylee12R)",
    hint: "External",
    keywords: "github code repositories",
    effect: { kind: "external", url: personal.github },
  },
  {
    id: "linkedin",
    label: "LinkedIn (Saylee-Ramteke)",
    hint: "External",
    keywords: "linkedin profile connect",
    effect: { kind: "external", url: personal.linkedin },
  },
];

export default function CommandPalette() {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copiedNotice, setCopiedNotice] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const filtered = query.trim()
    ? PALETTE_COMMANDS.filter((cmd) => {
        const q = query.toLowerCase();
        return (
          cmd.label.toLowerCase().includes(q) ||
          cmd.hint.toLowerCase().includes(q) ||
          cmd.keywords.toLowerCase().includes(q)
        );
      })
    : PALETTE_COMMANDS;

  const safeIndex = filtered.length ? activeIndex % filtered.length : 0;

  const closePalette = () => {
    dialogRef.current?.close();
  };

  const executeCommand = async (cmd: PaletteCommand) => {
    const { effect } = cmd;
    const scrollBehavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "auto"
      : "smooth";
    if (effect.kind === "scroll") {
      closePalette();
      const el = document.getElementById(effect.target);
      if (el) {
        el.scrollIntoView({ behavior: scrollBehavior });
        el.focus({ preventScroll: true });
      }
      return;
    }

    if (effect.kind === "project") {
      closePalette();
      const el = document.getElementById("work");
      if (el) el.scrollIntoView({ behavior: scrollBehavior });
      window.dispatchEvent(
        new CustomEvent("open-project-case", { detail: effect.projectId })
      );
      return;
    }

    if (effect.kind === "external") {
      closePalette();
      window.open(effect.url, "_blank", "noopener,noreferrer");
      return;
    }

    if (effect.kind === "copy-email") {
      try {
        await navigator.clipboard.writeText(personal.email);
        setCopiedNotice(true);
        window.setTimeout(() => {
          setCopiedNotice(false);
          closePalette();
        }, 800);
      } catch {
        window.location.assign(`mailto:${personal.email}`);
        closePalette();
      }
    }
  };

  useEffect(() => {
    const openPalette = () => {
      const dialog = dialogRef.current;
      if (!dialog) return;
      setQuery("");
      setActiveIndex(0);
      if (!dialog.open) {
        dialog.showModal();
        window.requestAnimationFrame(() => inputRef.current?.focus());
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const dialog = dialogRef.current;
        if (dialog?.open) {
          dialog.close();
        } else {
          openPalette();
        }
      }
    };

    const onCustomOpen = () => openPalette();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("open-command-palette", onCustomOpen);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("open-command-palette", onCustomOpen);
    };
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const onClose = () => {
      dialog.returnValue = "";
      setQuery("");
      setActiveIndex(0);
    };
    dialog.addEventListener("close", onClose);

    if ("closedBy" in HTMLDialogElement.prototype) {
      return () => dialog.removeEventListener("close", onClose);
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
      dialog.removeEventListener("close", onClose);
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % filtered.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      const chosen = filtered[safeIndex];
      if (chosen) void executeCommand(chosen);
    }
  };

  const getIcon = (id: string) => {
    switch (id) {
      case "work":
      case "apheresis":
      case "janmitra":
        return <Sparkles className="h-4 w-4 text-[#a99bff]" aria-hidden="true" />;
      case "achievements":
        return <Trophy className="h-4 w-4 text-[#a99bff]" aria-hidden="true" />;
      case "stack":
        return <Layers className="h-4 w-4 text-[#a99bff]" aria-hidden="true" />;
      case "about":
        return <User className="h-4 w-4 text-[#a99bff]" aria-hidden="true" />;
      case "resume":
        return <FileText className="h-4 w-4 text-[#a99bff]" aria-hidden="true" />;
      case "copy-email":
        return <Copy className="h-4 w-4 text-[#a99bff]" aria-hidden="true" />;
      case "contact":
        return <Mail className="h-4 w-4 text-[#a99bff]" aria-hidden="true" />;
      default:
        return <Compass className="h-4 w-4 text-[#a99bff]" aria-hidden="true" />;
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="command-palette-heading"
      {...({ closedby: "any" } as Record<string, string>)}
      className="palette-dialog"
    >
      <div className="flex flex-col">
        <h1 id="command-palette-heading" className="visually-hidden">
          Observatory Command Palette
        </h1>

        <div className="flex items-center gap-3 border-b border-[#e5e5ff]/10 px-4 py-3.5">
          <Search className="h-4 w-4 text-[#a99bff] shrink-0" aria-hidden="true" />
          <label htmlFor="observatory-palette-input" className="visually-hidden">
            Search sections, projects, or actions
          </label>
          <input
            ref={inputRef}
            id="observatory-palette-input"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            onKeyDown={handleInputKeyDown}
            placeholder="Jump to Projects, Achievements, Stack, About, Contact, Resume..."
            className="w-full bg-transparent text-sm text-[#f1f0f5] placeholder:text-[#939bb0] focus:outline-none"
          />
          <button
            type="button"
            onClick={closePalette}
            aria-label="Close command palette"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-[#e5e5ff]/10 text-[#939bb0] hover:border-[#a99bff] hover:text-[#f1f0f5]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>

        <div
          role="listbox"
          aria-label="Navigation commands"
          className="max-h-[340px] overflow-y-auto p-2.5 space-y-1"
        >
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-[#939bb0]">
              No matching coordinates found for &ldquo;{query}&rdquo;.
            </p>
          ) : (
            filtered.map((cmd, idx) => {
              const isSelected = idx === safeIndex;
              const label =
                cmd.id === "copy-email" && copiedNotice
                  ? "Email Copied!"
                  : cmd.label;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => void executeCommand(cmd)}
                  className={`w-full flex items-center justify-between gap-4 rounded-lg px-3.5 py-2.5 text-left transition-colors ${
                    isSelected
                      ? "bg-[#10182b] text-[#f1f0f5] ring-1 ring-[#a99bff]/35"
                      : "text-[#939bb0] hover:bg-[#10182b]/60 hover:text-[#f1f0f5]"
                  }`}
                >
                  <span className="flex items-center gap-3 min-w-0">
                    {getIcon(cmd.id)}
                    <span className="text-sm font-medium text-[#f1f0f5] truncate">
                      {label}
                    </span>
                  </span>

                  <span className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline font-mono-celestial text-[11px] text-[#939bb0]">
                      {cmd.hint}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 opacity-60" aria-hidden="true" />
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between border-t border-[#e5e5ff]/10 bg-[#080b18]/60 px-4 py-2.5 font-mono-celestial text-[11px] text-[#939bb0]">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>Esc to close</span>
        </div>
      </div>
    </dialog>
  );
}
