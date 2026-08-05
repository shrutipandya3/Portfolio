"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Mail, Phone, Download, GitBranch, Link2 } from "lucide-react";
import { profile } from "@/lib/Data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

const stagger = {
  show: { transition: { staggerChildren: 0.07 } },
};

const pill = {
  hidden: { opacity: 0, scale: 0.88, y: 8 },
  show: { opacity: 1, scale: 1, y: 0 },
};

export function About() {
  return (
    <section
      id="about"
      aria-label="About Shruti Pandya"
      className="relative mx-auto max-w-6xl px-6 py-28 md:py-36"
    >
      <motion.p
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        variants={fadeUp}
        transition={{ duration: 0.5 }}
        className="font-mono text-sm uppercase tracking-[0.3em] text-[var(--color-accent)]"
      >
        About
      </motion.p>

      <div className="mt-8 grid grid-cols-1 gap-10 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
        {/* ── Info card ── */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.1 }}
          whileHover={{ y: -4 }}
          className="relative overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 backdrop-blur-xl transition-all duration-300 hover:border-[var(--color-accent)]/50 hover:shadow-lg sm:p-10"
        >
          {/* Ambient blobs */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-cranberry-400/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-cranberry-600/10 blur-3xl" />

          <h1 className="font-display text-3xl font-bold text-[var(--color-text)] sm:text-4xl">
            {profile.name}
          </h1>
          <p className="mt-2 font-mono text-sm text-[var(--color-accent)]">
            {profile.designation}
          </p>

          <p className="mt-6 max-w-xl leading-relaxed text-[var(--color-text-muted)]">
            {profile.intro}
          </p>

          {/* Contact pills */}
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <motion.a
              variants={pill}
              href={`mailto:${profile.email}`}
              className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 font-mono text-xs text-[var(--color-text)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-cranberry-500/5"
            >
              <Mail size={13} strokeWidth={1.8} /> {profile.email}
            </motion.a>
            <motion.a
              variants={pill}
              href={profile.phone.startsWith("+") ? `tel:${profile.phone.replace(/\s+/g, "")}` : "#"}
              className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 font-mono text-xs text-[var(--color-text)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-cranberry-500/5"
            >
              <Phone size={13} strokeWidth={1.8} /> {profile.phone}
            </motion.a>
            <motion.a
              variants={pill}
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 font-mono text-xs text-[var(--color-text)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-cranberry-500/5"
            >
              <Link2 size={13} strokeWidth={1.8} /> LinkedIn
            </motion.a>
            <motion.a
              variants={pill}
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-4 py-2 font-mono text-xs text-[var(--color-text)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)] hover:bg-cranberry-500/5"
            >
              <GitBranch size={13} strokeWidth={1.8} /> GitHub
            </motion.a>
          </motion.div>

          <a
            href={profile.resumeUrl}
            download="Shruti_Pandya_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-cranberry-600 px-6 py-3 font-mono text-sm font-medium text-cranberry-50 transition-all hover:bg-cranberry-700 hover:shadow-[0_4px_20px_rgba(190,68,104,0.4)] dark:bg-cranberry-500 dark:text-cranberry-950 dark:hover:bg-cranberry-400"
          >
            <Download size={15} /> Download Resume
          </a>
        </motion.div>

        {/* ── Photo ── */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={fadeUp}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative flex items-center justify-center"
        >
          <div className="relative aspect-square w-full max-w-sm overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] backdrop-blur-xl transition-all duration-300 hover:border-cranberry-400/40 hover:shadow-[0_0_40px_-8px_rgba(190,68,104,0.2)]">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="(max-width: 768px) 90vw, 400px"
              className="object-cover"
              priority
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cranberry-950/30 via-transparent to-transparent" />
          </div>
          <div className="pointer-events-none absolute -z-10 h-52 w-52 rounded-full bg-cranberry-400/20 blur-3xl" />
        </motion.div>
      </div>
    </section>
  );
}