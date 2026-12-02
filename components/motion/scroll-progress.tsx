"use client";

import { motion, useSpring } from "motion/react";
import { useLenisScroll } from "@/components/motion/smooth-scroll";

export function ScrollProgress() {
  const { scrollProgress } = useLenisScroll();
  const scaleX = useSpring(scrollProgress, {
    stiffness: 320,
    damping: 34,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-accent/90 shadow-[0_0_10px_rgba(16,185,129,0.6)] motion-reduce:hidden"
    />
  );
}
