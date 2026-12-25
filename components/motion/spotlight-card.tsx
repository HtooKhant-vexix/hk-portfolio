"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Sparkles } from "lucide-react";
import {
  type KeyboardEvent,
  type MouseEvent,
  type ReactNode,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  onHoverChange?: (hovered: boolean) => void;
  cursorLabel?: string;
  enableLayout?: boolean;
  orbIcon?: ReactNode;
  notch?: boolean;
  sideNotches?: boolean;
}

function buildNotchedPath(
  w: number,
  h: number,
  options: { topNotch: boolean; sideNotches: boolean }
) {
  const p = 0.75;
  const r = Math.min(22, Math.max(10, Math.min(w * 0.08, h * 0.22)));
  const useTopNotch = options.topNotch && w >= 190;
  const useSideNotches = options.sideNotches && h >= 190;

  const nx = w - 60;
  const cy = Math.max(110, Math.min(h - 68, h * 0.76));

  const parts: string[] = [`M ${p + r} ${p}`];

  if (useTopNotch) {
    parts.push(
      `L ${nx - 31} ${p}`,
      `Q ${nx - 25} ${p} ${nx - 23.5} ${6.5}`,
      `A 25 25 0 0 0 ${nx + 23.5} ${6.5}`,
      `Q ${nx + 25} ${p} ${nx + 31} ${p}`
    );
  }

  parts.push(
    `L ${w - p - r} ${p}`,
    `Q ${w - p} ${p} ${w - p} ${p + r}`
  );

  if (useSideNotches) {
    parts.push(
      `L ${w - p} ${cy - 17}`,
      `Q ${w - p} ${cy - 11} ${w - p - 5.5} ${cy - 9}`,
      `A 10.6 10.6 0 0 0 ${w - p - 5.5} ${cy + 9}`,
      `Q ${w - p} ${cy + 11} ${w - p} ${cy + 17}`
    );
  }

  parts.push(
    `L ${w - p} ${h - p - r}`,
    `Q ${w - p} ${h - p} ${w - p - r} ${h - p}`,
    `L ${p + r} ${h - p}`,
    `Q ${p} ${h - p} ${p} ${h - p - r}`
  );

  if (useSideNotches) {
    parts.push(
      `L ${p} ${cy + 17}`,
      `Q ${p} ${cy + 11} ${p + 5.5} ${cy + 9}`,
      `A 10.6 10.6 0 0 0 ${p + 5.5} ${cy - 9}`,
      `Q ${p} ${cy - 11} ${p} ${cy - 17}`
    );
  }

  parts.push(
    `L ${p} ${p + r}`,
    `Q ${p} ${p} ${p + r} ${p}`,
    "Z"
  );

  return parts.join(" ");
}

export function SpotlightCard({
  children,
  className = "",
  onClick,
  onHoverChange,
  cursorLabel,
  enableLayout = false,
  orbIcon,
  notch = true,
  sideNotches = true,
}: SpotlightCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const rawId = useId().replace(/:/g, "");
  const clipId = `notch-clip-${rawId}`;
  const gradId = `notch-stroke-${rawId}`;

  const cardRef = useRef<HTMLDivElement>(null);
  const rectRef = useRef<{ left: number; top: number } | null>(null);
  const [box, setBox] = useState<{ w: number; h: number } | null>(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const spotX = useSpring(mouseX, { stiffness: 320, damping: 32, mass: 0.35 });
  const spotY = useSpring(mouseY, { stiffness: 320, damping: 32, mass: 0.35 });
  const pillX = useSpring(mouseX, { stiffness: 420, damping: 32, mass: 0.35 });
  const pillY = useSpring(mouseY, { stiffness: 420, damping: 32, mass: 0.35 });

  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${spotX}px ${spotY}px, rgba(16, 185, 129, 0.16), transparent 78%)`;

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    let rafId = 0;
    const measure = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (w > 0 && h > 0) {
        setBox((prev) => (prev && prev.w === w && prev.h === h ? prev : { w, h }));
      }
    };

    const scheduleMeasure = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(measure);
    };

    const ro = new ResizeObserver(scheduleMeasure);
    ro.observe(el);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, []);

  function handleMouseMove({ clientX, clientY }: MouseEvent<HTMLDivElement>) {
    const rect = rectRef.current;
    if (!rect) return;
    mouseX.set(clientX - rect.left);
    mouseY.set(clientY - rect.top);
  }

  function handleMouseEnter(e: MouseEvent<HTMLDivElement>) {
    const { left, top } = e.currentTarget.getBoundingClientRect();
    rectRef.current = { left, top };
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
    setHovered(true);
    onHoverChange?.(true);
  }

  function handleMouseLeave() {
    rectRef.current = null;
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

  const notchedPath =
    box && notch ? buildNotchedPath(box.w, box.h, { topNotch: notch, sideNotches }) : null;

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 18, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: "some", margin: "0px 0px -40px 0px" }}
      exit={{ opacity: 0, scale: 0.97 }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      data-cursor={cursorLabel ? "card" : undefined}
      data-layout-enabled={enableLayout ? "true" : undefined}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      whileTap={onClick && !prefersReducedMotion ? { scale: 0.99 } : undefined}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.45, ease: EDITORIAL_EASE }}
      className="group relative h-full w-full min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      {/* Floating Circular Notch Orb cradling in top-right cutout */}
      {notch && (
        <motion.div
          aria-hidden="true"
          style={{ right: 41, top: -21 }}
          animate={
            prefersReducedMotion
              ? undefined
              : hovered
                ? { y: -3, scale: 1.08, rotate: 6 }
                : { y: 0, scale: 1, rotate: 0 }
          }
          transition={{ type: "spring", stiffness: 380, damping: 24, mass: 0.5 }}
          className="pointer-events-none absolute z-30 flex h-[38px] w-[38px] items-center justify-center rounded-full border border-emerald-500/40 bg-surface/95 text-accent shadow-[0_6px_18px_rgba(16,185,129,0.2)] transition-colors duration-200 group-hover:border-emerald-400/80 group-hover:bg-emerald-500/15 group-hover:shadow-[0_0_22px_rgba(16,185,129,0.42)] dark:bg-[#0b1311]/95 dark:text-emerald-300"
        >
          {orbIcon ?? <Sparkles className="h-4 w-4" />}
        </motion.div>
      )}

      {/* Translucent Notched Card Body (GPU-fast, zero heavy backdrop-blur stacks) */}
      <div
        style={notchedPath ? { clipPath: `url(#${clipId})` } : undefined}
        className={`relative h-full w-full overflow-hidden border bg-surface/92 p-6 shadow-[0_14px_38px_-14px_rgba(6,44,34,0.12)] transition-shadow duration-200 group-hover:shadow-[0_20px_48px_-14px_rgba(6,78,59,0.2)] dark:bg-[#0a100e]/90 dark:shadow-[0_22px_52px_-16px_rgba(0,0,0,0.75)] ${
          notchedPath ? "border-transparent" : "rounded-[22px] border-border/80"
        } ${className}`}
      >
        {/* Bottom volumetric emerald aurora bloom (matches reference card glow) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_62%_at_50%_104%,rgba(16,185,129,0.2),rgba(5,150,105,0.06)_52%,transparent_76%)] dark:bg-[radial-gradient(ellipse_90%_62%_at_50%_104%,rgba(16,185,129,0.26),rgba(5,150,105,0.08)_52%,transparent_78%)]"
        />

        {/* Cursor-tracked radial hover gleam */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: spotlightBg }}
        />

        <div className="relative z-10 flex h-full w-full min-w-0 flex-col justify-between">{children}</div>
      </div>

      {/* Combined SVG ClipPath Definition & Crisp Outline Path */}
      {box && notchedPath && (
        <svg
          aria-hidden="true"
          width={box.w}
          height={box.h}
          viewBox={`0 0 ${box.w} ${box.h}`}
          fill="none"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
        >
          <defs>
            <clipPath id={clipId} clipPathUnits="userSpaceOnUse">
              <path d={notchedPath} />
            </clipPath>
            <linearGradient id={gradId} x1="0" y1="0" x2={box.w} y2={box.h} gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="rgba(16, 185, 129, 0.45)" />
              <stop offset="50%" stopColor="rgba(16, 185, 129, 0.22)" />
              <stop offset="100%" stopColor="rgba(52, 211, 153, 0.52)" />
            </linearGradient>
          </defs>
          <path
            d={notchedPath}
            stroke={`url(#${gradId})`}
            strokeWidth="1.25"
            className="transition-opacity duration-200 group-hover:opacity-100 opacity-80"
          />
        </svg>
      )}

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
              className="pointer-events-none absolute left-0 top-0 z-40 hidden translate-x-3 translate-y-3 items-center gap-1 rounded-full border border-emerald-400/30 bg-accent px-2.5 py-1 font-mono text-[11px] font-semibold text-white shadow-lg will-change-transform dark:text-zinc-950 md:inline-flex"
            >
              <span>{cursorLabel}</span>
              <ArrowUpRight className="h-3 w-3" />
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </motion.div>
  );
}
