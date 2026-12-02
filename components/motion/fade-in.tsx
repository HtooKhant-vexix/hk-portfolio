"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  immediate?: boolean;
  ready?: boolean;
  yOffset?: number;
}

export function FadeIn({
  children,
  delay = 0,
  className,
  immediate = false,
  ready = true,
  yOffset = 24,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  const hiddenState = { opacity: 0, y: yOffset, scale: 0.98 };
  const visibleState = { opacity: 1, y: 0, scale: 1 };

  const transition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.6, ease: EDITORIAL_EASE, delay };

  if (immediate) {
    return (
      <motion.div
        initial={hiddenState}
        animate={ready ? visibleState : hiddenState}
        transition={transition}
        className={`will-change-transform ${className ?? ""}`}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={hiddenState}
      whileInView={visibleState}
      viewport={{ once: true, amount: "some", margin: "0px 0px -72px 0px" }}
      transition={transition}
      className={`will-change-transform ${className ?? ""}`}
    >
      {children}
    </motion.div>
  );
}
