"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[var(--color-bg)]"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: "easeInOut" }}
        >
          <div className="flex flex-col items-center gap-8">
            {/* Concentric rings */}
            <div className="relative flex items-center justify-center w-24 h-24">
              {/* Outermost ring — slowest */}
              <motion.span
                className="absolute inset-0 rounded-full border border-cranberry-300/20"
                style={{ borderTopColor: "var(--color-accent)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 2.8, repeat: Infinity, ease: "linear" }}
              />
              {/* Middle ring */}
              <motion.span
                className="absolute inset-3 rounded-full border border-cranberry-400/20"
                style={{ borderBottomColor: "var(--color-accent)", borderLeftColor: "transparent", borderRightColor: "transparent" }}
                animate={{ rotate: -360 }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              />
              {/* Inner ring */}
              <motion.span
                className="absolute inset-6 rounded-full border border-cranberry-500/30"
                style={{ borderTopColor: "var(--color-accent)", borderRightColor: "var(--color-accent)" }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "linear" }}
              />
              {/* Core pulse dot */}
              <motion.span
                className="absolute inset-[38px] rounded-full"
                style={{ background: "var(--color-accent)" }}
                animate={{ scale: [0.7, 1.2, 0.7], opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              />

              {/* Outer glow halo */}
              <motion.span
                className="absolute -inset-2 rounded-full"
                style={{
                  background: "radial-gradient(circle, rgba(190,68,104,0.15) 0%, transparent 70%)",
                }}
                animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.8, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>

            {/* Name + label */}
            <div className="flex flex-col items-center gap-1.5">
              <motion.p
                className="font-display text-xl font-bold tracking-tight text-[var(--color-text)]"
                animate={{ opacity: [0.5, 1, 0.5] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                Shruti Pandya
              </motion.p>
              <motion.p
                className="font-mono text-[10px] uppercase tracking-[0.35em] text-[var(--color-accent)]"
                animate={{ opacity: [0.4, 0.9, 0.4] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
              >
                Loading portfolio
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}