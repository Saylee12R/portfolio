"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./SocialIcons";
import { personal } from "../data";
import { fadeUp, staggerContainer } from "./animations";

export default function Hero() {
  return (
    <section
      id="home"
      className="section relative min-h-[85vh] flex items-center pt-20 pb-12 sm:pt-28 sm:pb-16"
      aria-label="Introduction"
    >
      <div className="container relative z-10">
        <div className="grid lg:grid-cols-[1fr_400px] gap-8 sm:gap-12 lg:gap-8 items-center">
          
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="show"
            className="max-w-2xl"
          >
            {/* Status */}
            <motion.div variants={fadeUp} className="mb-6 flex items-center gap-3">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                  B.Tech CSE & Business
                </span>
              </div>
              <span className="text-zinc-700 font-mono text-xs">/</span>
              <span className="text-xs font-mono text-zinc-400 uppercase tracking-wider">
                IIIT Lucknow
              </span>
            </motion.div>

            {/* Name */}
            <motion.h1
              variants={fadeUp}
              className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-white mb-6"
            >
              Saylee Ramteke
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={fadeUp}
              className="text-lg text-zinc-400 font-light leading-relaxed mb-10 max-w-xl"
            >
              Full-stack developer and blockchain enthusiast. I build web
              systems, write smart contracts, and actively contribute to open-source
              projects.
            </motion.p>

            {/* CTA Buttons & Socials */}
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="flex items-center gap-4">
                <a
                  href="#projects"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black text-sm font-medium hover:bg-zinc-200 transition-colors"
                >
                  View Projects
                </a>
                <a
                  href={personal.resume}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-transparent border border-zinc-700 text-white text-sm font-medium hover:bg-white/[0.03] transition-colors"
                >
                  Resume
                </a>
              </div>
              
              <div className="hidden sm:block w-px h-6 bg-zinc-800" />
              
              <div className="flex items-center gap-5">
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <GithubIcon size={18} />
                </a>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-zinc-400 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <LinkedinIcon size={18} />
                </a>
                <a
                  href={`mailto:${personal.email}`}
                  className="text-zinc-400 hover:text-white transition-colors"
                  aria-label="Email"
                >
                  <Mail size={18} />
                </a>
              </div>
            </motion.div>
          </motion.div>

          {/* Right Visual: Code/Terminal Element */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
            className="relative w-full max-w-lg mx-auto lg:max-w-none lg:mx-0"
          >
            <div className="absolute inset-0 bg-indigo-500/10 blur-[80px] rounded-full" />
            <div className="relative rounded-lg border border-white/[0.08] bg-[#0c0c0e] p-4 sm:p-6 shadow-2xl overflow-hidden">
              <div className="flex gap-2 mb-4 sm:mb-6">
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
                <div className="w-2.5 h-2.5 rounded-full bg-zinc-700" />
              </div>
              <div className="font-mono text-xs sm:text-sm text-zinc-400 leading-relaxed">
                <p className="mb-2"><span className="text-indigo-400">const</span> developer <span className="text-indigo-400">=</span> {'{'}</p>
                <p className="ml-3 sm:ml-4 mb-1">name: <span className="text-emerald-400">'Saylee Ramteke'</span>,</p>
                <p className="ml-3 sm:ml-4 mb-1">role: <span className="text-emerald-400">'Full Stack & Web3'</span>,</p>
                <p className="ml-3 sm:ml-4 mb-1">focus: [<span className="text-emerald-400">'Systems'</span>, <span className="text-emerald-400">'Smart Contracts'</span>],</p>
                <p className="ml-3 sm:ml-4 mb-2">status: <span className="text-emerald-400">'Building'</span></p>
                <p className="mb-4">{'}'};</p>
                
                <p className="mb-2 text-zinc-500">// Initialize</p>
                <p className="flex items-center gap-2">
                  <span className="text-indigo-400">await</span> developer.execute();
                  <span className="w-1.5 h-4 bg-white/50 animate-pulse inline-block" />
                </p>
              </div>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
