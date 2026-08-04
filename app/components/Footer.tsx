"use client";

import { Link2, Mail, Phone, GitBranch } from "lucide-react";
import { profile } from "@/lib/Data";
import { motion } from "framer-motion";

const links = [
  {
    href: profile.linkedin,
    label: "LinkedIn",
    icon: Link2,
    external: true,
  },
  {
    href: `mailto:${profile.email}`,
    label: profile.email,
    icon: Mail,
    external: false,
  },
  {
    href: `tel:${profile.phone.replace(/\s+/g, "")}`,
    label: profile.phone,
    icon: Phone,
    external: false,
  },
  {
    href: profile.github,
    label: "GitHub",
    icon: GitBranch,
    external: true,
  },
];

export function Footer() {
  return (
    <footer
      role="contentinfo"
      className="relative z-10 border-t border-[var(--color-border)] bg-[var(--color-surface)] backdrop-blur-md"
    >
      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          {/* Left — name + tagline */}
          <div>
            <p className="font-display text-base font-bold text-[var(--color-text)]">
              {profile.name}
            </p>
            <p className="mt-0.5 font-mono text-xs text-[var(--color-text-muted)]">
              Full Stack Engineer
            </p>
          </div>

          {/* Right — social links */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {links.map(({ href, label, icon: Icon, external }) => (
              <a
                key={label}
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
                aria-label={label}
                className="flex items-center gap-2 rounded-full border border-[var(--color-border)] px-3.5 py-2 font-mono text-xs text-[var(--color-text-muted)] transition-all hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
              >
                <Icon size={12} strokeWidth={1.8} />
                <span className="hidden sm:inline">{label}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
