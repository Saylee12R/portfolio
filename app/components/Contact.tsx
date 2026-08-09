"use client";

import { motion } from "framer-motion";
import { personal } from "../data";
import { fadeUp, staggerContainer } from "./animations";

export default function Contact() {
  const links = [
    { label: "GitHub", href: personal.github },
    { label: "LinkedIn", href: personal.linkedin },
    { label: "Email", href: `mailto:${personal.email}` },
    { label: "Resume", href: personal.resume },
  ];

  return (
    <section id="contact" className="section py-20 border-t border-zinc-900/50" aria-label="Contact">
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
          className="max-w-2xl mx-auto text-center"
        >
          <motion.h2
            variants={fadeUp}
            className="text-4xl md:text-5xl font-medium text-white mb-6 tracking-tight"
          >
            Let's build something.
          </motion.h2>

          <motion.p
            variants={fadeUp}
            className="text-zinc-400 text-sm md:text-base leading-relaxed mb-10 font-light"
          >
            I'm currently open to new opportunities, collaborations, and open-source contributions. 
            Feel free to reach out.
          </motion.p>

          <motion.div
            variants={fadeUp}
            className="flex flex-wrap justify-center items-center gap-6 md:gap-10 mb-16"
          >
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith("mailto") ? undefined : "_blank"}
                rel={href.startsWith("mailto") ? undefined : "noopener noreferrer"}
                className="font-mono text-sm text-zinc-400 hover:text-white transition-colors relative group"
              >
                {label}
                <span className="absolute -bottom-1.5 left-0 w-0 h-px bg-indigo-400 transition-all group-hover:w-full" />
              </a>
            ))}
          </motion.div>

          {/* Footer */}
          <motion.div
            variants={fadeUp}
            className="flex flex-col items-center gap-4"
          >
            <div className="w-10 h-px bg-zinc-800" />
            <p className="text-xs text-zinc-600 font-mono">
              © {new Date().getFullYear()} Saylee Ramteke. All rights reserved.
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
