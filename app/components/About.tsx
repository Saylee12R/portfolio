"use client";

import { motion } from "framer-motion";
import { about, education } from "../data";
import { fadeUp, staggerContainer } from "./animations";

export default function About() {
  return (
    <section id="about" className="section py-20 border-t border-zinc-900/50" aria-label="About me">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          <div className="grid md:grid-cols-[1fr_300px] gap-16 items-start">
            
            {/* Text Column */}
            <div>
              <motion.div variants={fadeUp} className="mb-8">
                <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
                  01 // About
                </span>
              </motion.div>

              <motion.h2
                variants={fadeUp}
                className="text-3xl sm:text-4xl font-medium text-white mb-8 leading-snug"
              >
                I build full-stack web applications and explore decentralized systems.
              </motion.h2>

              <div className="space-y-6 text-zinc-400 text-sm sm:text-base leading-relaxed font-light">
                {about.paragraphs.map((para, i) => (
                  <motion.p key={i} variants={fadeUp}>
                    {para}
                  </motion.p>
                ))}
              </div>
            </div>

            {/* Education Minimal Block */}
            <motion.div variants={fadeUp} className="pt-2 md:pt-20">
              <div className="pl-6 border-l border-zinc-800">
                <span className="block font-mono text-xs text-indigo-400 uppercase tracking-widest mb-4">
                  Education
                </span>
                
                <h3 className="text-base font-medium text-white mb-1">
                  {education.institution}
                </h3>
                <p className="text-sm text-zinc-400 mb-4 font-light">
                  {education.degree}
                </p>
                
                <div className="space-y-1 mb-5 font-mono text-xs text-zinc-500">
                  <p>{education.duration}</p>
                  <p>CGPA: <span className="text-zinc-300">{education.cgpa}</span></p>
                </div>

                <ul className="space-y-2">
                  {education.highlights.map((h, i) => (
                    <li key={i} className="text-xs text-zinc-500 flex items-start gap-2 font-light">
                      <span className="text-zinc-700 mt-0.5">-</span>
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
            
          </div>
        </motion.div>
      </div>
    </section>
  );
}
