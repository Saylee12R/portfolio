"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { GithubIcon } from "./SocialIcons";
import { projects } from "../data";
import { fadeUp, staggerContainer } from "./animations";

function ProjectShowcase({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const isEven = index % 2 === 0;

  return (
    <motion.article variants={fadeUp} className="w-full">
      <div className="grid md:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Project Info */}
        <div
          className={`md:col-span-5 flex flex-col justify-center ${
            !isEven ? "md:order-2" : "md:order-1"
          }`}
        >
          <div>
            <span className="font-mono text-xs text-indigo-400 mb-2 block">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h3 className="text-2xl sm:text-3xl font-medium text-white mb-2 tracking-tight">
              {project.name}
            </h3>
            <p className="text-zinc-400 text-sm font-light mb-4">
              {project.highlight}
            </p>

            <p className="text-zinc-300 text-sm leading-relaxed font-light mb-6">
              {project.description}
            </p>

            <div className="mb-5">
              <h4 className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest mb-1.5">
                My Role
              </h4>
              <p className="text-zinc-400 text-xs sm:text-sm leading-relaxed font-light">
                {project.contribution}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-[11px] text-zinc-500 uppercase tracking-widest mb-2">
                Technologies
              </h4>
              <div className="flex flex-wrap gap-x-2 gap-y-1">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs text-zinc-400 font-mono font-light bg-white/[0.03] px-2 py-0.5 rounded border border-white/[0.05]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-8 flex items-center gap-6">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors group"
              >
                <GithubIcon size={15} />
                <span className="relative font-mono">
                  Source
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all group-hover:w-full" />
                </span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs sm:text-sm text-zinc-400 hover:text-white transition-colors group"
              >
                <ExternalLink size={15} />
                <span className="relative font-mono">
                  Live Demo
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all group-hover:w-full" />
                </span>
              </a>
            )}
          </div>
        </div>

        {/* Project Image Preview - Controlled height & aspect ratio */}
        <div
          className={`md:col-span-7 h-[220px] sm:h-[260px] md:h-[290px] lg:h-[310px] rounded-lg bg-[#0c0c0e] border border-white/[0.08] overflow-hidden relative group transition-all duration-300 hover:border-white/[0.16] ${
            !isEven ? "md:order-1" : "md:order-2"
          }`}
        >
          <Image
            src={project.image}
            alt={project.name}
            fill
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority={index === 0}
          />
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="section py-20 md:py-28 border-t border-zinc-900/50"
      aria-label="Projects"
    >
      <div className="container">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          variants={staggerContainer}
        >
          {/* Section label */}
          <motion.div variants={fadeUp} className="mb-14">
            <span className="font-mono text-xs text-zinc-500 uppercase tracking-widest">
              03 // Featured Projects
            </span>
          </motion.div>

          <div className="flex flex-col space-y-20 md:space-y-28">
            {projects.map((project, i) => (
              <ProjectShowcase key={project.name} project={project} index={i} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
