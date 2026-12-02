"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { type KeyboardEvent, type MouseEvent, type ReactNode, useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  onHoverChange?: (hovered: boolean) => void;
  cursorLabel?: string;
}

export function SpotlightCard({
  children,
  className = "",
  onClick,
  onHoverChange,
  cursorLabel,
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const pillX = useSpring(mouseX, { stiffness: 360, damping: 30, mass: 0.5 });
  const pillY = useSpring(mouseY, { stiffness: 360, damping: 30, mass: 0.5 });

  function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent<HTMLDivElement>) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  function handleMouseEnter(e: MouseEvent<HTMLDivElement>) {
    handleMouseMove(e);
    setHovered(true);
    onHoverChange?.(true);
  }

  function handleMouseLeave() {
    setHovered(false);
    onHoverChange?.(false);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (!onClick) return;
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onClick();
    }
  }

  return (
    <motion.div
      layout={!prefersReducedMotion}
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.97 }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      whileTap={onClick && !prefersReducedMotion ? { scale: 0.99 } : undefined}
      transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
      className={`group relative h-full overflow-hidden rounded-xl border border-border bg-surface/90 p-6 shadow-xs backdrop-blur-xs transition-colors duration-200 hover:border-zinc-300 hover:shadow-[0_14px_40px_-14px_rgba(0,0,0,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:hover:border-zinc-700 dark:hover:shadow-[0_14px_40px_-14px_rgba(0,0,0,0.65)] ${className}`}
    >
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              420px circle at ${mouseX}px ${mouseY}px,
              rgba(16, 185, 129, 0.14),
              transparent 80%
            )
          `,
        }}
      />

      {cursorLabel && !prefersReducedMotion && (
        <AnimatePresence>
          {hovered && (
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
              style={{ x: pillX, y: pillY }}
              className="pointer-events-none absolute left-0 top-0 z-30 hidden -translate-x-1/2 -translate-y-[135%] items-center gap-1 rounded-full border border-emerald-400/30 bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold text-white shadow-lg dark:text-zinc-950 md:inline-flex"
            >
              <span>{cursorLabel}</span>
              <ArrowUpRight className="h-3 w-3" />
            </motion.div>
          )}
        </AnimatePresence>
      )}

      <div className="relative z-10 flex h-full flex-col justify-between">{children}</div>
    </motion.div>
  );
}
