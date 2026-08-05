"use client";

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { techStack } from "@/lib/Data";
import {
  Code2,
  Layout,
  Server,
  Database,
  Cloud,
  Wrench,
  MoveRight,
} from "lucide-react";

const categoryIcons = [Code2, Layout, Server, Database, Cloud, Wrench];

export function TechStack() {
  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollRange, setScrollRange] = useState(0);

  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  useEffect(() => {
    const updateScrollRange = () => {
      if (containerRef.current && containerRef.current.parentElement) {
        const containerWidth = containerRef.current.scrollWidth;
        const computedStyle = window.getComputedStyle(
          containerRef.current.parentElement
        );
        const paddingLeft = parseFloat(computedStyle.paddingLeft) || 0;
        const paddingRight = parseFloat(computedStyle.paddingRight) || 0;
        const contentWidth =
          containerRef.current.parentElement.clientWidth -
          paddingLeft -
          paddingRight;

        setScrollRange(Math.max(0, containerWidth - contentWidth));
      }
    };

    updateScrollRange();
    window.addEventListener("resize", updateScrollRange);
    return () => window.removeEventListener("resize", updateScrollRange);
  }, []);

  // Transform vertical scroll to horizontal translation
  const x = useTransform(scrollYProgress, [0, 1], [0, -scrollRange]);

  return (
    <section
      ref={targetRef}
      id="stack"
      aria-label="Tech stack and tools"
      className="relative h-[260vh]"
    >
      <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
        {/* Section Header */}
        <div className="mx-auto max-w-6xl px-8 md:px-16 lg:px-24 w-full shrink-0">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="font-mono text-sm uppercase tracking-[0.3em] text-[var(--color-accent)]"
          >
            Toolkit
          </motion.p>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mt-2">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: 0.05 }}
              className="font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl"
            >
              Stack &amp; tools
            </motion.h2>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-2 font-mono text-xs text-[var(--color-accent)]"
            >
              <span>Scroll down to navigate</span>
              <MoveRight size={14} className="animate-pulse" />
            </motion.div>
          </div>
        </div>

        {/* Horizontal Cards Container */}
        <div className="mt-10 overflow-hidden px-8 md:px-16 lg:px-24 w-full">
          <motion.div ref={containerRef} style={{ x }} className="flex gap-8 w-max pb-4">
            {techStack.map((card, i) => {
              const Icon = categoryIcons[i] ?? Code2;
              return (
                <motion.div
                  key={card.title}
                  whileHover={{ y: -4 }}
                  className="relative w-[300px] sm:w-[350px] shrink-0 select-none overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 backdrop-blur-xl transition-all duration-300 hover:border-[var(--color-accent)]/50 hover:shadow-md"
                >
                  {/* Card Header & Badge */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[var(--color-border)] bg-cranberry-500/8 text-[var(--color-accent)]">
                        <Icon size={18} strokeWidth={1.8} />
                      </span>
                      <h3 className="font-display text-base font-semibold leading-tight text-[var(--color-text)]">
                        {card.title}
                      </h3>
                    </div>

                    <span className="font-mono text-[10px] tracking-widest text-[var(--color-text-muted)] opacity-70">
                      0{i + 1} / 06
                    </span>
                  </div>

                  {/* Groups */}
                  <div className="mt-6 space-y-4">
                    {card.groups.map((g) => (
                      <div key={g.label}>
                        <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--color-accent)]">
                          {g.label}
                        </p>
                        <p className="mt-1 text-xs sm:text-sm leading-relaxed text-[var(--color-text-muted)]">
                          {g.items}
                        </p>
                      </div>
                    ))}
                  </div>


                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
}