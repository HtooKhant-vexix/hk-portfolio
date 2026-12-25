"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";

interface IntroOverlayProps {
  active: boolean;
  onFinish: () => void;
}

const INTRO_SWEEP_MS = 460;

export function IntroOverlay({ active, onFinish }: IntroOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const onFinishRef = useRef(onFinish);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion || performance.now() >= 2200) {
      onFinishRef.current();
      return;
    }

    const timer = window.setTimeout(() => {
      onFinishRef.current();
    }, INTRO_SWEEP_MS);

    return () => window.clearTimeout(timer);
  }, [active, prefersReducedMotion]);

  if (prefersReducedMotion) return null;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.24, ease: EDITORIAL_EASE } }}
          className="pointer-events-none fixed inset-x-0 top-0 z-[90] overflow-hidden select-none"
        >
          {/* Non-occluding top emerald scanline sweep (preserves instant FCP/LCP & clickability) */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: INTRO_SWEEP_MS / 1000, ease: EDITORIAL_EASE }}
            className="h-[2px] w-full origin-left bg-gradient-to-r from-emerald-600 via-emerald-400 to-teal-300 shadow-[0_0_16px_rgba(16,185,129,0.85)] will-change-transform"
          />

          {/* Subtle top atmospheric beam wash that fades out cleanly */}
          <motion.div
            initial={{ opacity: 0.45, y: 0 }}
            animate={{ opacity: 0, y: -12 }}
            transition={{ duration: INTRO_SWEEP_MS / 1000, ease: EDITORIAL_EASE }}
            style={{
              background:
                "radial-gradient(ellipse 70% 100% at 50% 0%, rgba(16, 185, 129, 0.16), transparent 72%)",
            }}
            className="h-24 w-full will-change-transform"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
