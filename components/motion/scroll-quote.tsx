"use client";

import { motion, type MotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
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
  const opacity = useTransform(progress, range, [0.16, 1]);

  return (
    <span className="relative mr-[0.28em] inline-block">
      <motion.span style={{ opacity }} className="inline-block">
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

  const words = quote.split(/\s+/);

  return (
    <section
      ref={containerRef}
      aria-label="Engineering principle"
      className="py-8 md:py-12"
    >
      <div className="mx-auto max-w-3xl border-y border-border/70 py-10 md:py-14">
        <p className="text-2xl font-semibold leading-snug tracking-tight text-zinc-100 sm:text-3xl md:text-4xl">
          {prefersReducedMotion
            ? quote
            : words.map((word, idx) => {
                const start = idx / words.length;
                const end = start + 1 / words.length;
                return (
                  <Word
                    key={`${word}-${idx}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
        </p>
        {attribution && (
          <p className="mt-4 font-mono text-xs uppercase tracking-wider text-zinc-500">
            {attribution}
          </p>
        )}
      </div>
    </section>
  );
}
