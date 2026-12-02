"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
  yOffset?: number;
}

export function FadeIn({
  children,
  delay = 0,
  className,
  immediate = false,
  yOffset = 18,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  // Keep initial/visible shapes identical across SSR and first client render
  // to avoid hydration mismatches when prefers-reduced-motion is enabled.
  const hiddenState = { opacity: 0, y: yOffset, filter: "blur(5px)" };
  const visibleState = { opacity: 1, y: 0, filter: "blur(0px)" };

  const transition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.55, ease: EDITORIAL_EASE, delay };

  if (immediate) {
    return (
      <motion.div
        initial={hiddenState}
        animate={visibleState}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={hiddenState}
      whileInView={visibleState}
      viewport={{ once: true, amount: "some" }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
