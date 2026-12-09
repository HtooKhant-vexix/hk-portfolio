"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";

type CursorVariant = "default" | "interactive" | "card" | "text";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [variant, setVariant] = useState<CursorVariant>("default");
  const visibleRef = useRef(false);
  const variantRef = useRef<CursorVariant>("default");

  // Raw coordinates for 0ms-lag pointer tip
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Smooth spring coordinates for the trailing ring
  const ringX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.4 });

  useEffect(() => {
    if (prefersReducedMotion) return;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (!finePointer.matches) return;

    const root = document.documentElement;

    function detectVariant(target: EventTarget | null): CursorVariant {
      if (!(target instanceof Element)) return "default";
      if (target.closest("input, textarea, [contenteditable='true']")) return "text";
      if (target.closest("[data-cursor='card']")) return "card";
      if (target.closest("a, button, [role='button'], label, select")) return "interactive";
      return "default";
    }

    function handlePointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      if (!visibleRef.current) {
        visibleRef.current = true;
        root.classList.add("custom-cursor-active");
        setVisible(true);
      }

      const nextVariant = detectVariant(e.target);
      if (nextVariant !== variantRef.current) {
        variantRef.current = nextVariant;
        setVariant(nextVariant);
      }
    }

    function handlePointerDown(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      setPressed(true);
    }

    function handlePointerUp() {
      setPressed(false);
    }

    function handleMouseLeave() {
      if (visibleRef.current) {
        visibleRef.current = false;
        setVisible(false);
      }
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      visibleRef.current = false;
      root.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion, rawX, rawY]);

  const showPointer = !prefersReducedMotion && visible && variant !== "text";
  const showRing = showPointer && variant !== "card";

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] hidden motion-reduce:hidden md:block"
    >
      {/* Smooth spring trailing halo ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: showRing ? (variant === "interactive" ? 0.9 : 0.45) : 0,
          scale: pressed ? 0.78 : variant === "interactive" ? 1.45 : 1,
        }}
        transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        className="absolute left-0 top-0 -ml-3.5 -mt-3.5 h-7 w-7 rounded-full border border-emerald-500/70 bg-emerald-500/10 will-change-transform"
      />

      {/* Crisp geometric pointer icon (0ms lag at pointer tip) */}
      <motion.div
        style={{ x: rawX, y: rawY }}
        animate={{
          opacity: showPointer ? 1 : 0,
          scale: pressed ? 0.86 : variant === "interactive" ? 1.08 : 1,
        }}
        transition={{ duration: 0.14, ease: EDITORIAL_EASE }}
        className="absolute left-0 top-0 -ml-[2px] -mt-[2px] will-change-transform drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]"
      >
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M4.5 3.5L19.5 11.2L12.6 13.4L9.8 20.2L4.5 3.5Z"
            className="fill-accent stroke-white dark:stroke-zinc-950"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      </motion.div>
    </div>
  );
}
