"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, FileText } from "lucide-react";
import { nav, personal } from "../data";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Active section tracking
      const sections = nav.map((item) => item.href.replace("#", "")).slice();
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#09090b]/90 backdrop-blur-md border-b border-white/[0.04]"
          : "bg-transparent py-2"
      }`}
      aria-label="Main navigation"
    >
      <div className="container">
        <div className="flex items-center justify-between h-14 md:h-16">
          {/* Logo */}
          <button
            onClick={() => handleNavClick("#home")}
            className="font-mono text-sm font-semibold tracking-tight text-white hover:text-indigo-400 transition-colors"
            aria-label="Go to home"
          >
            saylee.r
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-6">
            {nav.map((item) => {
              const isActive = activeSection === item.href.replace("#", "");
              return (
                <button
                  key={item.href}
                  onClick={() => handleNavClick(item.href)}
                  className={`text-xs font-mono tracking-wide transition-all duration-150 ${
                    isActive
                      ? "text-indigo-400"
                      : "text-zinc-500 hover:text-zinc-300"
                  }`}
                  aria-current={isActive ? "true" : undefined}
                >
                  {item.label}
                </button>
              );
            })}
            <a
              href={personal.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-mono font-medium text-white bg-indigo-500/20 hover:bg-indigo-500/30 transition-all duration-150"
            >
              <FileText size={12} />
              Resume
            </a>
          </div>

          {/* Mobile toggle */}
          <div className="md:hidden flex items-center">
            <button
              className="p-2 -mr-2 text-zinc-400 hover:text-zinc-200 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-[#09090b]/95 backdrop-blur-md border-b border-white/[0.04]"
          >
            <div className="container py-4 flex flex-col gap-4">
              {nav.map((item) => {
                const isActive = activeSection === item.href.replace("#", "");
                return (
                  <button
                    key={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className={`text-left text-sm font-mono tracking-wide ${
                      isActive ? "text-indigo-400" : "text-zinc-400"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <a
                href={personal.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-mono text-white mt-2"
                onClick={() => setMobileOpen(false)}
              >
                <FileText size={14} />
                View Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
