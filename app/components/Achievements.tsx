"use client";

import { motion } from "framer-motion";
import { achievements } from "../data";
import { fadeUp, staggerContainerFast } from "./animations";

export default function Achievements() {
  return (
    <section id="achievements" className="section py-20 border-t border-zinc-900/50" aria-label="Achievements">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainerFast}
          className="grid md:grid-cols-[200px_1fr] gap-8 md:gap-16 items-start"
        >
          {/* Section label */}
          <motion.div variants={fadeUp}>
            <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
              05 // Achievements
            </span>
          </motion.div>

          <div className="space-y-12">
            {achievements.map((item, i) => (
              <motion.div key={item.title} variants={fadeUp} className="group flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6">
                <div className="sm:w-32 shrink-0">
                  <span className="font-mono text-xs text-zinc-500 uppercase tracking-wider">
                    {item.category}
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-medium text-zinc-200 mb-2 group-hover:text-indigo-400 transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed font-light">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
