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
    // Hard safety net on mount in case exit animation stalls on mobile Safari
    const hardClearTimer = window.setTimeout(() => {
      onFinishRef.current();
      setForceCleared(true);
    }, 1500);

    return () => window.clearTimeout(hardClearTimer);
  }, []);

  useEffect(() => {
    if (!active) return;

    const finishTimer = window.setTimeout(
      () => onFinishRef.current(),
      prefersReducedMotion ? 0 : 750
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
          onWheel={() => onFinishRef.current()}
          initial={{ y: 0, opacity: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0 }
              : {
                  y: "-100%",
                  transition: { duration: 0.45, ease: EDITORIAL_EASE },
                }
          }
          className="intro-failsafe fixed inset-0 z-[100] flex h-dvh w-screen cursor-pointer flex-col items-center justify-center overflow-hidden bg-background px-6 select-none will-change-transform"
        >
          {/* Centered emerald glow */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.2), transparent 62%)",
            }}
            className="pointer-events-none absolute h-[30rem] w-[30rem]"
          />

          {/* Horizontal accent line */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-emerald-500/40 to-transparent"
          />

          {/* Immediately visible center crest & lockup (never black/blank during load) */}
          <div className="relative z-10 flex w-full max-w-md flex-col items-center rounded-3xl bg-background/90 px-8 py-6 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/45 bg-surface shadow-[0_0_24px_rgba(16,185,129,0.2)]">
              <span className="font-display text-base font-bold tracking-tight text-ink">
                HK<span className="text-accent">.</span>
              </span>
            </div>

            <div className="mt-4 inline-flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-accent-fg uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>BKK · 13.75°N // Portfolio</span>
            </div>

            <motion.p
              initial={{ opacity: 1, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
              className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl"
            >
              {PROFILE.name}
              <span className="text-accent">.</span>
            </motion.p>

            <p className="mt-1 font-mono text-xs text-ink-muted sm:text-sm">
              {PROFILE.role}
            </p>

            <div className="mt-5 h-[2px] w-44 overflow-hidden rounded-full bg-border">
              <motion.div
                initial={{ scaleX: 0.15 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.65, ease: EDITORIAL_EASE }}
                className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-emerald-300 to-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.75)]"
              />
            </div>

            <span className="mt-3.5 font-mono text-[10px] tracking-widest text-ink-subtle uppercase">
              Tap or scroll to enter
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
