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
      className="py-8 md:py-12"
    >
      <div className="relative mx-auto max-w-3xl border-y border-border/80 py-10 md:py-14">
        <motion.div
          aria-hidden="true"
          style={{ scaleX: prefersReducedMotion ? 1 : smoothProgress }}
          className="pointer-events-none absolute inset-x-0 top-0 h-[1.5px] origin-left bg-gradient-to-r from-emerald-500/80 via-emerald-400/50 to-transparent"
        />
        <p className="text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl md:text-4xl">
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
          <p className="mt-4 font-mono text-xs uppercase tracking-wider text-ink-subtle">
            {attribution}
          </p>
        )}
      </div>
    </section>
  );
}
