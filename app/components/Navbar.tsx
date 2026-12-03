"use client";

import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";
import { nav, personal } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = nav
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled
          ? "bg-[#080b18]/80 backdrop-blur-md border-b border-[#e5e5ff]/[0.08]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
        <div className="flex h-20 items-center justify-between gap-6">
          {/* Natural Floating Brand */}
          <a
            href="#home"
            className="font-editorial text-2xl font-medium tracking-tight text-[#f1f0f5] hover:text-[#a99bff] transition-colors"
          >
            {personal.name}
          </a>

          {/* Minimal Floating Navigation */}
          <nav
            ref={navRef}
            aria-label="Primary"
            className="scrollspy-nav hidden md:flex items-center gap-7"
          >
            {nav.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  aria-current={isActive ? "true" : "false"}
                  className={`scrollspy-link text-[13px] tracking-wide transition-colors ${
                    isActive
                      ? "target-current text-[#a99bff]"
                      : "text-[#939bb0] hover:text-[#f1f0f5]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[13px] font-medium text-[#a99bff] border-b border-[#a99bff]/40 pb-0.5 hover:border-[#a99bff] hover:text-[#e5e5ff] transition-colors"
            >
              Resume
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("open-command-palette"))}
              aria-label="Open command palette (Command or Control + K)"
              className="font-mono-celestial text-[11px] text-[#939bb0] hover:text-[#f1f0f5] border border-[#e5e5ff]/12 rounded px-2 py-0.5 transition-colors"
            >
              ⌘K
            </button>
          </nav>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-observatory-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center text-[#f1f0f5]"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-observatory-nav"
          className="md:hidden bg-[#080b18]/95 backdrop-blur-lg border-t border-[#e5e5ff]/[0.08]"
        >
          <nav
            aria-label="Mobile"
            className="mx-auto max-w-[1160px] px-6 py-8 flex flex-col gap-5"
          >
            {nav.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-editorial text-2xl text-[#f1f0f5] hover:text-[#a99bff] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="pt-4 border-t border-[#e5e5ff]/[0.08] text-sm font-medium text-[#a99bff]"
            >
              Resume (PDF) ↗
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                window.dispatchEvent(new CustomEvent("open-command-palette"));
              }}
              className="text-left font-mono-celestial text-xs text-[#939bb0] hover:text-[#f1f0f5]"
            >
              Command Palette (⌘K)
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
