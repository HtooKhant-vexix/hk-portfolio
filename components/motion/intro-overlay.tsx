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

    if (prefersReducedMotion || performance.now() >= 2200) {
      onFinishRef.current();
      return;
    }

    let rafId = 0;
    let handoffTriggered = false;
    const start = performance.now();

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(1, elapsed / INTRO_DURATION_MS);
      // Smooth cubic-in-out ease so the bar sweeps noticeably from 0% to 100%
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const nextProgress = elapsed >= INTRO_DURATION_MS - 110 ? 100 : Math.round(eased * 100);
      setProgress(nextProgress);

      // Overlap landing reveal by ~110ms so Navbar + Hero rise underneath as the curtain lifts
      if (!handoffTriggered && elapsed >= INTRO_DURATION_MS - 110) {
        handoffTriggered = true;
        onFinishRef.current();
        return;
      }

      if (t < 1) {
        rafId = requestAnimationFrame(step);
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
                  opacity: 0.96,
                  transition: { duration: 0.56, ease: EDITORIAL_EASE },
                }
          }
          className="intro-failsafe fixed inset-0 z-[100] flex h-dvh w-screen cursor-pointer flex-col items-center justify-center overflow-hidden bg-background px-6 select-none will-change-transform"
        >
          {/* Subtle architectural blueprint grid masked radially */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,black_30%,transparent_100%)]"
          />

          {/* Centered emerald aurora bloom */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 50% 48%, rgba(16, 185, 129, 0.22), rgba(16, 185, 129, 0.06) 44%, transparent 70%)",
            }}
            className="pointer-events-none absolute h-[34rem] w-[34rem]"
          />

          {/* Precision crosshairs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-emerald-500/25 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-emerald-500/15 to-transparent"
          />

          {/* Corner architectural coordinates */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 top-6 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-ink-subtle uppercase sm:inset-x-10 sm:top-8"
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>HK // PORTFOLIO</span>
            </span>
            <span className="hidden sm:inline">BKK · 13.75°N 100.50°E</span>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-6 bottom-6 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-ink-subtle uppercase sm:inset-x-10 sm:bottom-8"
          >
            <span>FULL-STACK · SYSTEMS</span>
            <span className="text-accent-fg tabular-nums">
              {progress >= 95 ? "READY" : "BOOT"}
            </span>
          </div>

          {/* Luminous emerald scan beam along the bottom curtain edge during wipe */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_24px_rgba(16,185,129,0.85)]"
          />

          {/* Center crest, editorial lockup & telemetry progress card */}
          <div className="relative z-10 flex w-full max-w-md flex-col items-center rounded-3xl border border-emerald-500/20 bg-surface/90 px-8 py-8 text-center shadow-[0_24px_64px_-16px_rgba(0,0,0,0.45)] dark:bg-[#0b100e]/92">
            {/* Corner bracket ticks */}
            <span aria-hidden="true" className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-emerald-400/50" />
            <span aria-hidden="true" className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-emerald-400/50" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-emerald-400/50" />
            <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-emerald-400/50" />

            {/* Orbital crest */}
            <div className="relative flex h-16 w-16 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-emerald-500/25"
              />
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-[spin_7s_linear_infinite] rounded-full border border-transparent border-t-emerald-400/80 border-r-emerald-400/30"
                />
              )}
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-emerald-500/45 bg-background shadow-[0_0_24px_rgba(16,185,129,0.22)]">
                <span className="font-display text-base font-bold tracking-tight text-ink">
                  HK<span className="text-accent">.</span>
                </span>
              </div>
            </div>

            <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-accent-fg uppercase">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
              <span>Bangkok · ICT</span>
            </div>

            <p className="mt-3.5 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
              {PROFILE.name}
              <span className="text-accent">.</span>
            </p>

            <p className="mt-1.5 font-mono text-xs text-ink-muted sm:text-sm">
              {PROFILE.role}
            </p>

            {/* Synchronized progress track + live % readout */}
            <div className="mt-6 w-56">
              <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-wider text-ink-subtle">
                <span>{progress >= 95 ? "SYSTEMS READY" : "INITIALIZING"}</span>
                <span className="text-accent-fg tabular-nums">
                  {String(progress).padStart(2, "0")}%
                </span>
              </div>
              <div className="relative h-1 w-full overflow-hidden rounded-full bg-border/80">
                <div
                  style={{ transform: `scaleX(${progress / 100})` }}
                  className="h-full w-full origin-left rounded-full bg-gradient-to-r from-emerald-600 via-emerald-400 to-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.9)] will-change-transform"
                />
              </div>
            </div>

            <span className="mt-5 font-mono text-[10px] tracking-[0.2em] text-ink-subtle uppercase">
              Tap or scroll to enter
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
