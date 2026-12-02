"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { PROFILE } from "@/data/portfolio";

interface IntroOverlayProps {
  active: boolean;
  onFinish: () => void;
}

export function IntroOverlay({ active, onFinish }: IntroOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const onFinishRef = useRef(onFinish);
  const [forceCleared, setForceCleared] = useState(false);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    // Hard safety net on mount in case AnimatePresence exit stalls on iOS Safari
    const hardClearTimer = window.setTimeout(() => {
      onFinishRef.current();
      setForceCleared(true);
    }, 2300);

    return () => window.clearTimeout(hardClearTimer);
  }, []);

  useEffect(() => {
    if (!active) return;

    const finishTimer = window.setTimeout(
      () => onFinishRef.current(),
      prefersReducedMotion ? 0 : 1150
    );

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        onFinishRef.current();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(finishTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [active, prefersReducedMotion]);

  if (forceCleared) return null;

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          role="presentation"
          onClick={() => onFinishRef.current()}
          onTouchEnd={() => onFinishRef.current()}
          initial={{ y: 0, opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : {
                  y: "-105%",
                  opacity: 0,
                  transition: { duration: 0.65, ease: EDITORIAL_EASE },
                }
          }
          className="intro-failsafe fixed inset-0 z-[100] flex h-dvh w-screen cursor-pointer flex-col items-center justify-center overflow-hidden bg-background px-6 select-none will-change-transform"
        >
          {/* Subtle centered emerald glow */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.2), transparent 65%)",
            }}
            className="pointer-events-none absolute h-[32rem] w-[32rem]"
          />

          <div className="relative z-10 flex w-full max-w-md flex-col items-center text-center">
            {/* Top monogram badge */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-accent-fg"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{PROFILE.name.toLowerCase().replace(/\s+/g, ".")}</span>
            </motion.div>

            {/* Masked editorial name reveal */}
            <div className="mt-5 overflow-hidden">
              <motion.p
                initial={{ y: "105%" }}
                animate={{ y: "0%" }}
                transition={{ duration: 0.55, delay: 0.12, ease: EDITORIAL_EASE }}
                className="font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
              >
                {PROFILE.name}
                <span className="text-accent">.</span>
              </motion.p>
            </div>

            <div className="mt-2 overflow-hidden">
              <motion.p
                initial={{ y: "105%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                transition={{ duration: 0.45, delay: 0.26, ease: EDITORIAL_EASE }}
                className="font-mono text-xs text-ink-muted sm:text-sm"
              >
                {PROFILE.role}
              </motion.p>
            </div>

            {/* Sweeping emerald hairline loader */}
            <div className="mt-7 h-[2px] w-44 overflow-hidden rounded-full bg-border">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.9, delay: 0.1, ease: EDITORIAL_EASE }}
                className="h-full w-full origin-left bg-accent shadow-[0_0_10px_rgba(16,185,129,0.8)]"
              />
            </div>

            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.65 }}
              transition={{ duration: 0.4, delay: 0.35 }}
              className="mt-5 font-mono text-[10px] uppercase tracking-widest text-ink-subtle"
            >
              Tap anywhere to skip
            </motion.span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
