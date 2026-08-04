"use client";

import { motion } from "framer-motion";
import { GraduationCap, BookOpen, MapPin } from "lucide-react";
import { education } from "@/lib/Data";

const icons = [GraduationCap, BookOpen];

export function Education() {
  return (
    <section
      id="education"
      aria-label="Education"
      className="relative mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      {/* Decorative background orb */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-cranberry-400/6 blur-[80px]" />

      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="font-mono text-sm uppercase tracking-[0.3em] text-[var(--color-accent)]"
      >
        Education
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mt-3 font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl"
      >
        Foundation &amp; roots.
      </motion.h2>

      <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
        {education.map((entry, i) => {
          const Icon = icons[i] ?? GraduationCap;
          return (
            <motion.article
              key={entry.school}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: "easeOut", delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 backdrop-blur-xl transition-all duration-300 hover:border-[var(--color-accent)]/50 hover:shadow-md"
            >

              {/* Icon badge */}
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-cranberry-500/8 text-[var(--color-accent)] transition-colors group-hover:border-cranberry-400/50 group-hover:bg-cranberry-500/15">
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <span className="font-mono text-xs text-[var(--color-text-muted)] mt-1">
                  {entry.range}
                </span>
              </div>

              <h3 className="mt-5 font-display text-xl font-bold text-[var(--color-text)] leading-snug">
                {entry.school}
              </h3>

              <div className="mt-1.5 flex items-center gap-1 font-mono text-[11px] text-[var(--color-text-muted)]">
                <MapPin size={10} strokeWidth={2} />
                {entry.location}
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-muted)]">
                {entry.detail}
              </p>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
