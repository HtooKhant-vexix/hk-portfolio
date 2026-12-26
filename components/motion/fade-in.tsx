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
  yOffset = 22,
}: FadeInProps) {
  const prefersReducedMotion = useReducedMotion();

  const hiddenState = { opacity: 0, y: yOffset, scale: 0.98 };
  const visibleState = { opacity: 1, y: 0, scale: 1 };

  const transition = prefersReducedMotion
    ? { duration: 0.01 }
    : { duration: 0.58, ease: EDITORIAL_EASE, delay: ready ? delay : 0 };

  if (immediate) {
    return (
      <motion.div
        data-hero-reveal=""
        initial={false}
        animate={ready ? visibleState : hiddenState}
        transition={transition}
        className={className}
      >
        {children}
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px 80px 0px" }}
      transition={prefersReducedMotion ? { duration: 0.01 } : { duration: 0.48, ease: EDITORIAL_EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
