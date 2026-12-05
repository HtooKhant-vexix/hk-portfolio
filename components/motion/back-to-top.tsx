"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import { ArrowUp } from "lucide-react";
import { useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { useLenisScroll } from "@/components/motion/smooth-scroll";

interface BackToTopProps {
  hidden?: boolean;
}

export function BackToTop({ hidden = false }: BackToTopProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useLenisScroll();
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const shouldShow = latest > 360;
    if (shouldShow !== visible) {
      setVisible(shouldShow);
    }
  });

  function scrollToTop() {
    scrollTo(0);
  }

  return (
    <AnimatePresence>
      {visible && !hidden && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.8 }}
          whileHover={prefersReducedMotion ? undefined : { y: -2, scale: 1.05 }}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.94 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.35, ease: EDITORIAL_EASE }}
          className="fixed bottom-4 right-4 z-40 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-surface/95 text-ink shadow-[0_12px_32px_-8px_rgba(0,0,0,0.22)] transition-colors hover:border-emerald-500/40 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:border-zinc-700/80 dark:shadow-[0_12px_32px_-8px_rgba(0,0,0,0.75)] sm:bottom-6 sm:right-6 sm:h-11 sm:w-11"
        >
          <ArrowUp className="h-4 w-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
