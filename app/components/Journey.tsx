"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { journey } from "@/lib/Data";
import { MapPin, CalendarDays } from "lucide-react";

export function Journey() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 85%", "end 40%"],
  });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="work"
      aria-label="Work experience"
      className="relative mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      <motion.p
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5 }}
        className="font-mono text-sm uppercase tracking-[0.3em] text-[var(--color-accent)]"
      >
        My Journey
      </motion.p>
      <motion.h2
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mt-3 font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl"
      >
        Every role, a commit.
      </motion.h2>

      <div ref={containerRef} className="relative mt-16">
        {/* Base track line */}
        <div className="absolute left-[7px] top-1 bottom-1 w-px bg-[var(--color-border)] md:left-1/2 md:-translate-x-1/2" />
        {/* Scroll-linked progress line */}
        <motion.div
          className="absolute left-[7px] top-1 w-px origin-top md:left-1/2 md:-translate-x-1/2"
          style={{
            height: lineHeight,
            background: "linear-gradient(to bottom, var(--color-accent), rgba(190,68,104,0.3))",
          }}
        />

        <div className="flex flex-col gap-14">
          {journey.map((entry, i) => {
            const isLeft = i % 2 === 0;
            return (
              <motion.div
                key={entry.company}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="relative pl-10 md:grid md:grid-cols-2 md:gap-14 md:pl-0"
              >
                {/* Animated node */}
                <span className="absolute left-0 top-2 flex h-4 w-4 items-center justify-center md:left-1/2 md:-translate-x-1/2">
                  <motion.span
                    className="absolute h-5 w-5 rounded-full bg-cranberry-400/30"
                    animate={{ scale: [1, 2, 1], opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
                  />
                  <span className="relative h-2.5 w-2.5 rounded-full bg-[var(--color-accent)] ring-4 ring-[var(--color-bg)] shadow-[0_0_8px_2px_rgba(190,68,104,0.4)]" />
                </span>

                {/* Card */}
                <div className={isLeft ? "md:col-start-1" : "md:col-start-2"}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className={`relative rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 backdrop-blur-xl transition-all duration-300 hover:border-[var(--color-accent)]/50 hover:shadow-md ${
                      isLeft ? "md:mr-6" : "md:ml-6"
                    }`}
                  >

                    {/* Header row */}
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-mono text-xs text-[var(--color-accent)]">
                        <CalendarDays size={11} strokeWidth={2} />
                        <span className="uppercase tracking-widest">{entry.range}</span>
                      </div>
                      <div className="flex items-center gap-1 font-mono text-[10px] text-[var(--color-text-muted)]">
                        <MapPin size={10} strokeWidth={2} />
                        {entry.location}
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-lg font-bold text-[var(--color-text)] leading-snug">
                      {entry.company}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-[var(--color-text)]">
                      {entry.role}
                    </p>

                    {/* Stack pill */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {entry.stack.split(", ").map((tech) => (
                        <span
                          key={tech}
                          className="rounded-full border border-[var(--color-border)] bg-cranberry-500/5 px-2.5 py-0.5 font-mono text-[10px] text-[var(--color-accent)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <ul className="mt-5 space-y-3">
                      {entry.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex gap-3 text-sm leading-relaxed text-[var(--color-text-muted)]"
                        >
                          <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-cranberry-400" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}