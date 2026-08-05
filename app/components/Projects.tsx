"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ExternalLinkIcon, GitBranchIcon } from "lucide-react";
import { projects } from "@/lib/Data";

export function Projects() {
  return (
    <section
      id="projects"
      aria-label="Projects"
      className="relative mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="font-mono text-sm uppercase tracking-[0.3em] text-[var(--color-accent)]"
      >
        Projects
      </motion.p>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-3">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl"
        >
          Things I have built.
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex items-center gap-2 font-mono text-xs text-[var(--color-accent)]"
        >
          <span>Hover / tap card to view tech stack &amp; links →</span>
        </motion.p>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut", delay: index * 0.1 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => setHovered((prev) => !prev)}
      whileHover={{ y: -6 }}
      className="relative flex min-h-[520px] sm:min-h-[580px] flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8 backdrop-blur-xl transition-all duration-300 hover:border-[var(--color-accent)]/50 hover:shadow-xl cursor-pointer"
    >
      {/* Project preview image container */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[var(--color-border)] bg-cranberry-950/20">
        <Image
          src={project.image}
          alt={`Preview of ${project.title}`}
          fill
          sizes="(max-width: 768px) 90vw, 500px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* Existing project data — ALWAYS visible */}
      <div className="mt-6 flex flex-col flex-1 pb-16">
        <div className="flex items-center justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--color-accent)]">
            0{index + 1}
          </p>
          <span className="font-mono text-[10px] uppercase text-[var(--color-text-muted)]">
            Featured Project
          </span>
        </div>
        <h3 className="mt-2 font-display text-2xl font-bold text-[var(--color-text)] leading-tight">
          {project.title}
        </h3>

        <ul className="mt-4 space-y-3 flex-1">
          {project.bullets.map((bullet) => (
            <li
              key={bullet}
              className="flex gap-2.5 text-sm leading-relaxed text-[var(--color-text-muted)]"
            >
              <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-cranberry-400" />
              {bullet}
            </li>
          ))}
        </ul>
      </div>

      {/* Hover reveal overlay with frosted glass blur background */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            key="hover-overlay"
            initial={{ opacity: 0, y: 36 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="absolute inset-x-0 bottom-0 border-t border-[var(--color-border)] bg-[var(--color-surface-raised)] p-6 sm:p-8 shadow-xl z-20"
          >
            {/* Tech Stack */}
            <div>
              <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-accent)] mb-2.5">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--color-border)] bg-cranberry-500/10 px-3.5 py-1 font-mono text-xs text-[var(--color-accent)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Action buttons */}
            {(project.github && project.github !== "/" || project.live && project.live !== "/") && (
              <div className="mt-5 flex items-center gap-3.5">
                {project.github && project.github !== "/" && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} GitHub`}
                    className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 font-mono text-xs text-[var(--color-text)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-cranberry-500/5"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <GitBranchIcon size={13} strokeWidth={1.8} /> GitHub
                  </a>
                )}
                {project.live && project.live !== "/" && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${project.title} live demo`}
                    className="flex items-center gap-2 rounded-full bg-cranberry-600 px-4 py-2 font-mono text-xs text-cranberry-50 transition-all hover:bg-cranberry-700 dark:bg-cranberry-500 dark:text-cranberry-950 dark:hover:bg-cranberry-400"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ExternalLinkIcon size={13} strokeWidth={1.8} /> Live Demo
                  </a>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
