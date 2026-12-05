"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { PROFILE } from "@/data/portfolio";

interface IntroOverlayProps {
  active: boolean;
  onFinish: () => void;
}

const INTRO_DURATION_MS = 820;

export function IntroOverlay({ active, onFinish }: IntroOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const onFinishRef = useRef(onFinish);
  const [forceCleared, setForceCleared] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    // Hard safety net on mount in case exit animation stalls on iOS Safari
    const hardClearTimer = window.setTimeout(() => {
      onFinishRef.current();
      setForceCleared(true);
    }, 1800);

    return () => window.clearTimeout(hardClearTimer);
  }, []);

  useEffect(() => {
    if (!active) return;

    if (prefersReducedMotion) {
      onFinishRef.current();
      return;
    }

    let rafId = 0;
    let settleTimer = 0;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / INTRO_DURATION_MS);
      // Smooth cubic-in-out ease so the bar sweeps noticeably from 0% to 100%
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      setProgress(Math.round(eased * 100));

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        settleTimer = window.setTimeout(() => onFinishRef.current(), 90);
      }
    };

    rafId = requestAnimationFrame(step);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        onFinishRef.current();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.clearTimeout(settleTimer);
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
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  y: "-100%",
                  opacity: 0.94,
                  transition: { duration: 0.56, ease: EDITORIAL_EASE },
                }
          }
          className="intro-failsafe fixed inset-0 z-[100] flex h-dvh w-screen cursor-pointer flex-col items-center justify-center overflow-hidden bg-background px-6 select-none will-change-transform"
        >
          {/* Luminous emerald scan beam along the bottom curtain edge during wipe */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_24px_rgba(16,185,129,0.85)]"
          />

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

          {/* Center crest, lockup & monotonic progress readout */}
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

            <p className="mt-2 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {PROFILE.name}
              <span className="text-accent">.</span>
            </p>

            <p className="mt-1 font-mono text-xs text-ink-muted sm:text-sm">
              {PROFILE.role}
            </p>

            {/* Synchronized progress track + live % readout */}
            <div className="mt-6 w-52">
              <div className="mb-1.5 flex items-center justify-between font-mono text-[10px] tracking-wider text-ink-subtle">
                <span>LOADING</span>
                <span className="text-accent-fg tabular-nums">
                  {String(progress).padStart(2, "0")}%
                </span>
              </div>
              <div className="h-[3px] w-full overflow-hidden rounded-full bg-border">
                <div
                  style={{ transform: `scaleX(${progress / 100})` }}
                  className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-emerald-300 to-emerald-400 shadow-[0_0_10px_rgba(16,185,129,0.85)] will-change-transform"
                />
              </div>
            </div>

            <span className="mt-4 font-mono text-[10px] tracking-widest text-ink-subtle uppercase">
              Tap or scroll to enter
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
