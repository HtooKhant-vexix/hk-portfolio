"use client";

import { motion, type MotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";

interface ScrollQuoteProps {
  quote: string;
  attribution?: string;
}

function Word({
  word,
  progress,
  range,
}: {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const prefersReducedMotion = useReducedMotion();
  const opacity = useTransform(progress, range, [0.16, 1]);
  const y = useTransform(progress, range, [5, 0]);

  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span
        style={prefersReducedMotion ? undefined : { opacity, y }}
        className="inline-block motion-reduce:!opacity-100"
      >
        {word}
      </motion.span>
    </span>
  );
}

export function ScrollQuote({ quote, attribution }: ScrollQuoteProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 28,
    mass: 0.25,
  });

  const words = quote.split(/\s+/);

  return (
    <section
      ref={containerRef}
      aria-label="Engineering principle"
      className="relative overflow-hidden py-16 md:py-24"
    >
      {/* Dotted halftone ambient visual anchored at bottom + glowing horizon arc */}
      <div
        aria-hidden="true"
        className="dither-backdrop pointer-events-none absolute inset-x-0 bottom-0 h-52 opacity-75 [mask-image:radial-gradient(ellipse_80%_80%_at_50%_100%,black_25%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 68% 54% at 50% 108%, rgba(16, 185, 129, 0.28), rgba(16, 185, 129, 0.08) 45%, transparent 72%)",
        }}
        className="pointer-events-none absolute inset-x-0 -bottom-16 mx-auto h-56 max-w-4xl"
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 110"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full opacity-80 sm:h-24"
      >
        <defs>
          <linearGradient id="quoteHorizon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="rgba(16, 185, 129, 0)" />
            <stop offset="50%" stopColor="rgba(52, 211, 153, 0.75)" />
            <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
          </linearGradient>
        </defs>
        <path
          d="M 0 105 Q 600 10 1200 105"
          fill="none"
          stroke="url(#quoteHorizon)"
          strokeWidth="1.5"
        />
      </svg>

      <div className="relative z-10 mx-auto max-w-3xl border-y border-white/10 py-12 text-center md:py-16">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? 1 : smoothProgress }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-gradient-to-r from-emerald-500/80 via-emerald-400/50 to-transparent"
        />
        <p className="font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl md:text-4xl">
          {words.map((word, idx) => {
            const start = idx / words.length;
            const end = start + 1 / words.length;
            return (
              <Word
                key={`${word}-${idx}`}
                word={word}
                progress={smoothProgress}
                range={[start, end]}
              />
            );
          })}
        </p>
        {attribution && (
          <p className="mt-5 font-mono text-xs uppercase tracking-[0.2em] text-emerald-300/80">
            {attribution}
          </p>
        )}
      </div>
    </section>
  );
}
