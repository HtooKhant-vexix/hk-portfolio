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
  enableLayout?: boolean;
}

export function SpotlightCard({
  children,
  className = "",
  onClick,
  onHoverChange,
  cursorLabel,
  enableLayout = false,
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const pillX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const pillY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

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
      layout={enableLayout && !prefersReducedMotion}
      initial={{ opacity: 0, y: 18, scale: 0.98 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -40px 0px" }}
      exit={{ opacity: 0, scale: 0.97 }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      data-cursor={cursorLabel ? "card" : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      whileTap={onClick && !prefersReducedMotion ? { scale: 0.99 } : undefined}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.45, ease: EDITORIAL_EASE }}
      className={`group relative h-full overflow-hidden rounded-2xl border border-border/90 bg-gradient-to-b from-surface/95 to-surface/80 p-6 backdrop-blur-sm shadow-[0_2px_6px_rgba(0,0,0,0.04),0_14px_34px_-12px_rgba(6,44,34,0.1)] transition-[border-color,box-shadow] duration-200 hover:border-emerald-500/40 hover:shadow-[0_18px_46px_-14px_rgba(6,78,59,0.18)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_18px_42px_-16px_rgba(0,0,0,0.6)] dark:hover:border-emerald-500/40 dark:hover:shadow-[inset_0_1px_0_0_rgba(16,185,129,0.18),0_22px_52px_-14px_rgba(0,0,0,0.82)] ${className}`}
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
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.85 }}
              transition={{ duration: 0.16, ease: EDITORIAL_EASE }}
              style={{ x: pillX, y: pillY }}
              className="pointer-events-none absolute left-0 top-0 z-30 hidden translate-x-3 translate-y-3 items-center gap-1 rounded-full border border-emerald-400/30 bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold text-white shadow-lg will-change-transform dark:text-zinc-950 md:inline-flex"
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
