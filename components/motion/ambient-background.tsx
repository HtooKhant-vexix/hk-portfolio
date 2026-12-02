"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { useEffect } from "react";

const GRID_BEAMS = [
  { id: "h1", axis: "x" as const, pos: "18%", duration: 9, delay: 0 },
  { id: "h2", axis: "x" as const, pos: "54%", duration: 13, delay: 3 },
  { id: "v1", axis: "y" as const, pos: "22%", duration: 11, delay: 1.5 },
  { id: "v2", axis: "y" as const, pos: "76%", duration: 14, delay: 4.5 },
];

export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(-1000);
  const rawY = useMotionValue(-1000);

  const cursorX = useSpring(rawX, { stiffness: 180, damping: 28, mass: 0.6 });
  const cursorY = useSpring(rawY, { stiffness: 180, damping: 28, mass: 0.6 });

  useEffect(() => {
    if (prefersReducedMotion) return;

    function handlePointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [prefersReducedMotion, rawX, rawY]);

  const dotRevealMask = useMotionTemplate`radial-gradient(280px circle at ${cursorX}px ${cursorY}px, black 0%, transparent 75%)`;
  const cursorAurora = useMotionTemplate`radial-gradient(520px circle at ${cursorX}px ${cursorY}px, rgba(16, 185, 129, 0.09), transparent 70%)`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Base architectural grid */}
      <div className="ambient-grid absolute inset-0 [mask-image:radial-gradient(ellipse_90%_75%_at_50%_20%,black_25%,transparent_100%)]" />

      {/* Interactive dot-matrix layer revealed beneath the mouse cursor */}
      <motion.div
        style={{
          WebkitMaskImage: dotRevealMask,
          maskImage: dotRevealMask,
        }}
        className="ambient-dots absolute inset-0 opacity-90 motion-reduce:hidden"
      />

      {/* Soft cursor-tracking emerald wash */}
      <motion.div
        style={{ background: cursorAurora }}
        className="absolute inset-0 motion-reduce:hidden"
      />

      {/* Flowing light-beams gliding along grid tracks */}
      {GRID_BEAMS.map((beam) =>
        beam.axis === "x" ? (
          <motion.span
            key={beam.id}
            style={{ top: beam.pos }}
            initial={{ x: "-20vw", opacity: 0 }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    x: ["-20vw", "120vw"],
                    opacity: [0, 0.85, 0.85, 0],
                  }
            }
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute left-0 h-px w-44 bg-gradient-to-r from-transparent via-emerald-500/60 to-transparent motion-reduce:hidden"
          />
        ) : (
          <motion.span
            key={beam.id}
            style={{ left: beam.pos }}
            initial={{ y: "-20vh", opacity: 0 }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: ["-20vh", "120vh"],
                    opacity: [0, 0.75, 0.75, 0],
                  }
            }
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 h-44 w-px bg-gradient-to-b from-transparent via-emerald-500/50 to-transparent motion-reduce:hidden"
          />
        )
      )}

      {/* Top atmospheric emerald glow */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, 40, -24, 0],
                y: [0, -22, 24, 0],
                scale: [1, 1.08, 0.96, 1],
              }
        }
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-44 left-1/2 h-[36rem] w-[50rem] -translate-x-1/2 rounded-full bg-emerald-500/14 blur-[125px] dark:bg-emerald-500/12"
      />

      {/* Secondary teal/cyan ambient orb */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                x: [0, -34, 26, 0],
                y: [0, 28, -18, 0],
                scale: [1, 0.94, 1.06, 1],
              }
        }
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[36%] -right-32 h-[30rem] w-[30rem] rounded-full bg-teal-400/12 blur-[130px] dark:bg-teal-500/[0.09]"
      />

      {/* Bottom ambient depth */}
      <div className="absolute -bottom-48 -left-32 h-[28rem] w-[34rem] rounded-full bg-emerald-400/10 blur-[125px] dark:bg-emerald-500/[0.08]" />
    </div>
  );
}
