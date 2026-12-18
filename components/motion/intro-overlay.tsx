"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";

interface IntroOverlayProps {
  active: boolean;
  onFinish: () => void;
}

const INTRO_DURATION_MS = 760;

export function IntroOverlay({ active, onFinish }: IntroOverlayProps) {
  const prefersReducedMotion = useReducedMotion();
  const onFinishRef = useRef(onFinish);
  const [forceCleared, setForceCleared] = useState(false);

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

    const handoffTimer = window.setTimeout(() => {
      onFinishRef.current();
    }, INTRO_DURATION_MS);

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        onFinishRef.current();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(handoffTimer);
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
          initial={{ opacity: 1, scale: 1 }}
          exit={
            prefersReducedMotion
              ? { opacity: 0, transition: { duration: 0.15 } }
              : {
                  opacity: 0,
                  scale: 1.06,
                  transition: { duration: 0.48, ease: EDITORIAL_EASE },
                }
          }
          className="intro-failsafe fixed inset-0 z-[100] flex h-dvh w-screen cursor-pointer flex-col items-center justify-center overflow-hidden bg-[#09090b] px-6 select-none will-change-transform"
        >
          {/* Subtle architectural blueprint grid masked radially */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(16,185,129,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.06)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_50%,black_25%,transparent_100%)]"
          />

          {/* Centered emerald glow */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.24), rgba(16, 185, 129, 0.06) 44%, transparent 70%)",
            }}
            className="pointer-events-none absolute h-[28rem] w-[28rem]"
          />

          {/* Centered glowing HK. monogram */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.45, ease: EDITORIAL_EASE }}
            className="relative z-10 flex flex-col items-center"
          >
            <div className="relative flex h-24 w-24 items-center justify-center">
              <span
                aria-hidden="true"
                className="absolute inset-0 rounded-full border border-emerald-500/25 shadow-[0_0_40px_rgba(16,185,129,0.28)]"
              />
              {!prefersReducedMotion && (
                <span
                  aria-hidden="true"
                  className="absolute inset-0 animate-[spin_6s_linear_infinite] rounded-full border border-transparent border-t-emerald-400/90 border-r-emerald-400/30"
                />
              )}
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-400/45 bg-[#0f1413] shadow-[0_0_28px_rgba(16,185,129,0.3)]">
                <span className="font-display text-xl font-bold tracking-tight text-white">
                  HK<span className="text-emerald-400">.</span>
                </span>
              </div>
            </div>

            <span className="mt-5 font-mono text-[10px] tracking-[0.26em] text-emerald-300/75 uppercase">
              Htoo Aung Khant
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
