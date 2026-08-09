"use client";

import { motion } from "framer-motion";
import { skills } from "../data";
import { fadeUp, staggerContainerFast } from "./animations";

const skillCategories = [
  { label: "Languages", key: "languages" },
  { label: "Frontend", key: "frontend" },
  { label: "Backend", key: "backend" },
  { label: "Blockchain", key: "blockchain" },
  { label: "Databases", key: "databases" },
  { label: "Tools", key: "tools" },
] as const;

export default function Skills() {
  return (
    <section id="skills" className="section py-20 border-t border-zinc-900/50" aria-label="Technical skills">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainerFast}
          className="grid md:grid-cols-[200px_1fr] gap-8 md:gap-16"
        >
          {/* Section label */}
          <motion.div variants={fadeUp}>
            <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
              02 // Tech Stack
            </span>
          </motion.div>

          <div className="space-y-10">
            {skillCategories.map(({ label, key }) => (
              <motion.div key={key} variants={fadeUp}>
                <h3 className="font-mono text-xs text-zinc-500 uppercase tracking-wider mb-3">
                  {label}
                </h3>
                <p className="text-zinc-200 text-sm sm:text-base leading-relaxed font-light">
                  {skills[key].join(" · ")}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
