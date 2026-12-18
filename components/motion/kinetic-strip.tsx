"use client";

import { motion, useReducedMotion, useTransform } from "motion/react";
import { useLenisScroll } from "@/components/motion/smooth-scroll";

const TOP_ITEMS = [
  "NEXT.JS 16",
  "TYPESCRIPT",
  "REACT NATIVE",
  "NODE.JS",
  "POSTGRESQL",
  "42 BANGKOK",
];

const BOTTOM_ITEMS = [
  "MQTT & MODBUS",
  "AWS EC2",
  "MEDUSAJS V2",
  "REDIS",
  "C SYSTEMS",
  "TAILWIND V4",
];

export function KineticStrip() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY, scrollVelocity } = useLenisScroll();

  // Direct Lenis scroll-driven opposing horizontal parallax + momentum skew
  const topX = useTransform(scrollY, [0, 2800], ["0%", "-26%"]);
  const bottomX = useTransform(scrollY, [0, 2800], ["-20%", "6%"]);
  const skewX = useTransform(scrollVelocity, [-45, 0, 45], [-2.5, 0, 2.5]);

  return (
    <div
      aria-hidden="true"
      className="-mx-4 overflow-hidden border-y border-border/70 bg-surface/40 py-4 select-none sm:-mx-6"
    >
      <motion.div
        style={{
          x: prefersReducedMotion ? 0 : topX,
          skewX: prefersReducedMotion ? 0 : skewX,
        }}
        className="flex w-max items-center gap-6 whitespace-nowrap font-display text-lg font-bold tracking-tight text-ink/20 will-change-transform sm:text-2xl"
      >
        {[...TOP_ITEMS, ...TOP_ITEMS, ...TOP_ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-6">
            <span className={idx % 2 === 0 ? "text-ink/25" : "text-accent/35"}>{item}</span>
            <span className="text-xs text-accent/40">✦</span>
          </span>
        ))}
      </motion.div>

      <motion.div
        style={{
          x: prefersReducedMotion ? 0 : bottomX,
          skewX: prefersReducedMotion ? 0 : skewX,
        }}
        className="mt-1.5 flex w-max items-center gap-6 whitespace-nowrap font-mono text-xs uppercase tracking-[0.22em] text-ink-subtle/60 will-change-transform"
      >
        {[...BOTTOM_ITEMS, ...BOTTOM_ITEMS, ...BOTTOM_ITEMS].map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-6">
            <span>{item}</span>
            <span className="text-border">/</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
