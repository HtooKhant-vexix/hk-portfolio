"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef } from "react";

type CursorVariant = "default" | "interactive" | "card" | "text";

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const visibleRef = useRef(false);
  const variantRef = useRef<CursorVariant>("default");
  const lastTargetRef = useRef<EventTarget | null>(null);

  // Raw coordinates for 0ms-lag pointer tip (zero React state updates for lowest INP)
  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // Smooth spring coordinates for the trailing halo ring
  const ringX = useSpring(rawX, { stiffness: 360, damping: 28, mass: 0.4 });
  const ringY = useSpring(rawY, { stiffness: 360, damping: 28, mass: 0.4 });

  // Compositor-only MotionValues driven directly without React re-renders on clicks/hovers
  const pointerOpacity = useMotionValue(0);
  const ringOpacity = useMotionValue(0);
  const pointerScale = useSpring(1, { stiffness: 520, damping: 30, mass: 0.3 });
  const ringScale = useSpring(1, { stiffness: 360, damping: 26, mass: 0.4 });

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

    function applyVisuals(nextVariant: CursorVariant, isPressed: boolean, isVisible: boolean) {
      const showPointer = isVisible && nextVariant !== "text";
      const showRing = showPointer && nextVariant !== "card";

      pointerOpacity.set(showPointer ? 1 : 0);
      ringOpacity.set(showRing ? (nextVariant === "interactive" ? 0.9 : 0.45) : 0);
      pointerScale.set(isPressed ? 0.86 : nextVariant === "interactive" ? 1.08 : 1);
      ringScale.set(isPressed ? 0.78 : nextVariant === "interactive" ? 1.45 : 1);
    }

    let pressed = false;

    function handlePointerMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      let changed = false;
      if (!visibleRef.current) {
        visibleRef.current = true;
        root.classList.add("custom-cursor-active");
        changed = true;
      }

      if (e.target !== lastTargetRef.current) {
        lastTargetRef.current = e.target;
        const nextVariant = detectVariant(e.target);
        if (nextVariant !== variantRef.current) {
          variantRef.current = nextVariant;
          changed = true;
        }
      }

      if (changed) {
        applyVisuals(variantRef.current, pressed, visibleRef.current);
      }
    }

    function handlePointerDown(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      pressed = true;
      applyVisuals(variantRef.current, pressed, visibleRef.current);
    }

    function handlePointerUp() {
      if (!pressed) return;
      pressed = false;
      applyVisuals(variantRef.current, pressed, visibleRef.current);
    }

    function handleMouseLeave() {
      if (visibleRef.current) {
        visibleRef.current = false;
        lastTargetRef.current = null;
        applyVisuals(variantRef.current, pressed, false);
      }
    }

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      visibleRef.current = false;
      lastTargetRef.current = null;
      root.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [prefersReducedMotion, rawX, rawY, pointerOpacity, ringOpacity, pointerScale, ringScale]);

  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[200] motion-reduce:hidden print:hidden"
    >
      {/* Smooth spring trailing halo ring */}
      <motion.div
        style={{ x: ringX, y: ringY, opacity: ringOpacity, scale: ringScale }}
        className="absolute left-0 top-0 -ml-3.5 -mt-3.5 h-7 w-7 rounded-full border border-emerald-500/70 bg-emerald-500/10 will-change-transform"
      />

      {/* Crisp geometric pointer icon (0ms lag at pointer tip) */}
      <motion.div
        style={{ x: rawX, y: rawY, opacity: pointerOpacity, scale: pointerScale }}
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
