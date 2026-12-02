"use client";

import { motion, useReducedMotion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";

export function ThemeToggle() {
  const prefersReducedMotion = useReducedMotion();
  const [spinCount, setSpinCount] = useState(0);

  function toggleTheme() {
    const root = document.documentElement;
    const isCurrentlyDark = root.classList.contains("dark");
    const nextDark = !isCurrentlyDark;
    root.classList.toggle("dark", nextDark);
    try {
      localStorage.setItem("theme", nextDark ? "dark" : "light");
    } catch {
      // Ignore storage failures in private browsing contexts
    }
    setSpinCount((prev) => prev + 1);
  }

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      aria-label="Toggle color theme"
      title="Toggle light / dark mode"
      animate={prefersReducedMotion ? undefined : { rotate: spinCount * 180 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
      transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-emerald-500/25 bg-emerald-500/10 text-accent-fg transition-colors duration-200 hover:bg-emerald-500/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Sun className="hidden h-4 w-4 dark:block" />
      <Moon className="block h-4 w-4 dark:hidden" />
    </motion.button>
  );
}
