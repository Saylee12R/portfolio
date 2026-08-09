"use client";

import { motion } from "framer-motion";
import { openSource } from "../data";
import { fadeUp, staggerContainer } from "./animations";

export default function OpenSource() {
  return (
    <section id="opensource" className="section py-20 border-t border-zinc-900/50" aria-label="Open source contributions">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="grid md:grid-cols-[200px_1fr] gap-8 md:gap-16 items-start"
        >
          {/* Section label */}
          <motion.div variants={fadeUp}>
            <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
              04 // Open Source
            </span>
          </motion.div>

          <div>
            <motion.h2
              variants={fadeUp}
              className="text-2xl sm:text-3xl font-medium text-white mb-6"
            >
              Building in public.
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-zinc-400 text-sm sm:text-base leading-relaxed mb-12 max-w-2xl font-light"
            >
              Working with unfamiliar codebases, understanding conventions, and collaborating through PR reviews builds engineering skills that isolated side projects cannot replicate.
            </motion.p>

            {/* Tree / Timeline representation */}
            <motion.div variants={fadeUp} className="font-mono text-sm sm:text-base text-zinc-400">
              <div className="mb-1 text-white">{openSource.period}</div>
              <div className="text-zinc-600">│</div>
              <div className="flex">
                <div className="text-zinc-600 mr-4">├──</div>
                <div>
                  <a href={openSource.programUrl} target="_blank" rel="noopener noreferrer" className="text-white hover:text-indigo-400 transition-colors">
                    {openSource.program}
                  </a>
                  <div className="text-xs text-indigo-400 mt-1">{openSource.role}</div>
                </div>
              </div>
              <div className="text-zinc-600">│</div>
              
              {openSource.contributions.map((contrib, i) => {
                const isLast = i === openSource.contributions.length - 1;
                return (
                  <div key={i}>
                    <div className="flex">
                      <div className="text-zinc-600 mr-4">{isLast ? '└──' : '├──'}</div>
                      <div>
                        <div className="text-zinc-300">{contrib.type}</div>
                        <div className="text-xs text-zinc-500 font-sans mt-1 leading-relaxed max-w-md">
                          {contrib.detail}
                        </div>
                      </div>
                    </div>
                    {!isLast && <div className="text-zinc-600">│</div>}
                  </div>
                );
              })}
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
