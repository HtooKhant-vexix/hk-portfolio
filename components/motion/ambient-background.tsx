"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { useEffect } from "react";
import { useLenisScroll } from "@/components/motion/smooth-scroll";

// Deterministic grid cells (col, row, delay, duration) aligned to 48px grid
const ANIMATED_CELLS: ReadonlyArray<readonly [number, number, number, number]> = [
  [2, 2, 0.2, 4.2],
  [5, 4, 1.4, 5.0],
  [9, 1, 0.8, 4.6],
  [12, 5, 2.1, 4.8],
  [16, 2, 0.5, 5.4],
  [20, 6, 1.9, 4.4],
  [24, 3, 1.1, 5.2],
  [4, 8, 2.7, 4.6],
  [8, 10, 0.4, 5.1],
  [14, 9, 1.7, 4.3],
  [19, 11, 2.4, 5.0],
  [23, 8, 0.9, 4.7],
  [27, 4, 1.5, 4.9],
  [11, 3, 3.0, 4.5],
];

// Beams aligned to exact 48px grid lines
const GRID_BEAMS = [
  { id: "h1", axis: "x" as const, linePx: 48 * 3, duration: 7.5, delay: 0 },
  { id: "h2", axis: "x" as const, linePx: 48 * 7, duration: 10.5, delay: 2.5 },
  { id: "h3", axis: "x" as const, linePx: 48 * 12, duration: 9.5, delay: 5 },
  { id: "v1", axis: "y" as const, linePx: 48 * 5, duration: 9, delay: 1 },
  { id: "v2", axis: "y" as const, linePx: 48 * 14, duration: 11.5, delay: 3.5 },
  { id: "v3", axis: "y" as const, linePx: 48 * 22, duration: 10, delay: 6 },
];

export function AmbientBackground() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollProgress } = useLenisScroll();
  const rawX = useMotionValue(-600);
  const rawY = useMotionValue(-600);

  // Offset by half of the 520px spotlight orb so transform-only positioning stays centered
  const cursorX = useSpring(rawX, { stiffness: 260, damping: 32, mass: 0.4 });
  const cursorY = useSpring(rawY, { stiffness: 260, damping: 32, mass: 0.4 });

  // Multi-speed Lenis scroll parallax layers
  const gridParallaxY = useTransform(scrollProgress, [0, 1], [0, -220]);
  const topOrbParallaxY = useTransform(scrollProgress, [0, 1], [0, -320]);
  const sideOrbParallaxY = useTransform(scrollProgress, [0, 1], [0, -400]);

  useEffect(() => {
    if (prefersReducedMotion) return;

    function handlePointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX - 260);
      rawY.set(e.clientY - 260);
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, [prefersReducedMotion, rawX, rawY]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Pre-softened radial aurora glows with Lenis scroll parallax */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : topOrbParallaxY }}
        className="pointer-events-none absolute -top-56 left-1/2 h-[44rem] w-[68rem] -translate-x-1/2 will-change-transform"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [-24, 32, -24],
                  y: [-14, 18, -14],
                }
          }
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(ellipse 64% 58% at 50% 50%, rgba(16, 185, 129, 0.25), rgba(20, 184, 166, 0.1) 46%, transparent 74%)",
          }}
          className="h-full w-full will-change-transform"
        />
      </motion.div>

      <motion.div
        style={{ y: prefersReducedMotion ? 0 : sideOrbParallaxY }}
        className="pointer-events-none absolute top-[28%] -right-40 h-[38rem] w-[38rem] will-change-transform"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  x: [0, -28, 0],
                  y: [0, 24, 0],
                }
          }
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(20, 184, 166, 0.16), transparent 68%)",
          }}
          className="h-full w-full will-change-transform"
        />
      </motion.div>

      <div
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.18), rgba(6, 95, 70, 0.08) 45%, transparent 72%)",
        }}
        className="absolute -bottom-48 -left-32 h-[38rem] w-[42rem]"
      />

      <div
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 50%, rgba(16, 185, 129, 0.14), transparent 72%)",
        }}
        className="absolute bottom-[-18rem] left-1/2 h-[34rem] w-[58rem] -translate-x-1/2"
      />

      {/* Base architectural SVG grid + pulsing emerald bento cells with Lenis parallax */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : gridParallaxY }}
        className="absolute -inset-y-64 inset-x-0 will-change-transform [mask-image:radial-gradient(ellipse_96%_94%_at_50%_50%,black_58%,transparent_100%)]"
      >
        <svg
          className="h-full w-full text-emerald-950/[0.085] dark:text-emerald-300/[0.07]"
          aria-hidden="true"
        >
          <defs>
            <pattern id="portfolio-grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M 48 0 L 0 0 0 48"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#portfolio-grid)" />

          {ANIMATED_CELLS.map(([col, row, delay, duration], idx) => (
            <motion.rect
              key={idx}
              width="47"
              height="47"
              x={col * 48 + 0.5}
              y={row * 48 + 0.5}
              initial={{ opacity: 0 }}
              animate={
                prefersReducedMotion
                  ? undefined
                  : { opacity: [0, 0.16, 0] }
              }
              transition={{
                duration,
                delay,
                repeat: Infinity,
                repeatDelay: 1.5,
                ease: "easeInOut",
              }}
              className="fill-emerald-600 dark:fill-emerald-400 motion-reduce:hidden"
            />
          ))}
        </svg>
      </motion.div>

      {/* Pure GPU-composited cursor spotlight (translate3d only, zero repaint) */}
      <motion.div
        style={{
          x: cursorX,
          y: cursorY,
          background:
            "radial-gradient(circle at center, rgba(16, 185, 129, 0.18) 0%, rgba(16, 185, 129, 0.06) 42%, transparent 72%)",
        }}
        className="absolute left-0 top-0 h-[520px] w-[520px] will-change-transform motion-reduce:hidden"
      />

      {/* GPU-composited light beams gliding along 48px grid tracks */}
      {GRID_BEAMS.map((beam) =>
        beam.axis === "x" ? (
          <motion.span
            key={beam.id}
            style={{ top: `${beam.linePx}px` }}
            initial={{ x: "-20vw", opacity: 0 }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    x: ["-20vw", "120vw"],
                    opacity: [0, 0.9, 0.9, 0],
                  }
            }
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute left-0 h-[1.5px] w-48 bg-gradient-to-r from-transparent via-emerald-500/80 to-transparent will-change-transform dark:via-emerald-400/80 motion-reduce:hidden"
          />
        ) : (
          <motion.span
            key={beam.id}
            style={{ left: `${beam.linePx}px` }}
            initial={{ y: "-20vh", opacity: 0 }}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: ["-20vh", "120vh"],
                    opacity: [0, 0.85, 0.85, 0],
                  }
            }
            transition={{
              duration: beam.duration,
              delay: beam.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-0 h-48 w-[1.5px] bg-gradient-to-b from-transparent via-emerald-500/75 to-transparent will-change-transform dark:via-emerald-400/75 motion-reduce:hidden"
          />
        )
      )}
    </div>
  );
}
