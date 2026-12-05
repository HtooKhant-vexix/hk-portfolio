"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, useId } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { useLenisScroll } from "@/components/motion/smooth-scroll";
import heroPortrait from "@/public/images/htoo-hero.jpg";

interface HeroParallaxProps {
  ready: boolean;
}

const TILT_SPRING = { stiffness: 210, damping: 22, mass: 0.55 };

function FourPointSparkle({
  className,
  from = "#ecfdf5",
  to = "#10b981",
}: {
  className?: string;
  from?: string;
  to?: string;
}) {
  const gradId = useId();
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id={gradId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      </defs>
      <path
        d="M32 2C35.2 21.6 42.4 28.8 62 32C42.4 35.2 35.2 42.4 32 62C28.8 42.4 21.6 35.2 2 32C21.6 28.8 28.8 21.6 32 2Z"
        fill={`url(#${gradId})`}
      />
    </svg>
  );
}

export function HeroParallax({ ready }: HeroParallaxProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY, scrollTo } = useLenisScroll();

  // Multi-plane Lenis scroll parallax (child offsets compose cleanly inside 3D tilt stage)
  const backPlateY = useTransform(scrollY, [0, 600], [0, 26]);
  const cardY = useTransform(scrollY, [0, 600], [0, -64]);
  const imageInnerY = useTransform(scrollY, [0, 600], [0, 14]);
  const imageScale = useTransform(scrollY, [0, 600], [1.01, 1.05]);
  const sparkleY = useTransform(scrollY, [0, 600], [0, -34]);
  const nameplateY = useTransform(scrollY, [0, 600], [0, -44]);

  // Interactive 3D perspective stage (fine pointer only)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, TILT_SPRING);
  const smoothY = useSpring(pointerY, TILT_SPRING);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [9, -9]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-9, 9]);
  const spotX = useTransform(smoothX, [-0.5, 0.5], [10, 90]);
  const spotY = useTransform(smoothY, [-0.5, 0.5], [10, 90]);
  const glareBg = useMotionTemplate`radial-gradient(300px circle at ${spotX}% ${spotY}%, rgba(110, 231, 183, 0.24), transparent 62%)`;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.96 }}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.96 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.68, delay: 0.2, ease: EDITORIAL_EASE }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{ perspective: 1000 }}
      className="relative mx-auto w-full max-w-[290px] py-2 sm:max-w-[310px] lg:max-w-[325px]"
    >
      {/* Soft ambient emerald glow under card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-full bg-emerald-500/[0.12] blur-3xl dark:bg-emerald-500/[0.15]"
      />

      {/* Unified 3D tilt stage */}
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { scale: 1.018 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        style={{
          y: prefersReducedMotion ? 0 : cardY,
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative aspect-[3/4] w-full will-change-transform"
      >
        {/* Depth Layer 0 (behind card): offset emerald depth plate */}
        <motion.div
          aria-hidden="true"
          style={{
            y: prefersReducedMotion ? 0 : backPlateY,
            z: prefersReducedMotion ? 0 : -28,
          }}
          className="pointer-events-none absolute -right-2.5 top-2.5 -bottom-2.5 left-2.5 rounded-3xl border border-emerald-500/30 bg-emerald-950/35 shadow-xl will-change-transform"
        />

        {/* Depth Layer 1 (main card face): 3:4 emerald pop-out portrait */}
        <div
          style={{ transform: "translateZ(0px)" }}
          className="relative h-full w-full overflow-hidden rounded-3xl border border-emerald-400/35 bg-[#09090b] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.5),0_0_36px_-14px_rgba(16,185,129,0.28)] dark:shadow-[0_28px_72px_-16px_rgba(0,0,0,0.9),0_0_42px_-14px_rgba(16,185,129,0.3)]"
        >
          {/* Optical inner image counter-parallax */}
          <motion.div
            style={{
              y: prefersReducedMotion ? 0 : imageInnerY,
              scale: prefersReducedMotion ? 1.01 : imageScale,
            }}
            className="absolute inset-0 will-change-transform"
          >
            <Image
              src={heroPortrait}
              alt="Htoo Aung Khant — Full-Stack Software Developer"
              fill
              loading="eager"
              quality={95}
              placeholder="blur"
              sizes="(max-width: 640px) 300px, 340px"
              className="object-cover object-center"
            />
          </motion.div>

          {/* Interactive 3D specular glare highlight */}
          {!prefersReducedMotion && (
            <motion.div
              aria-hidden="true"
              style={{ background: glareBg }}
              className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
            />
          )}

          {/* Crisp 3D glass rim bevel */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/15"
          />
        </div>

        {/* Depth Layer 2 (floating 26px above card): crisp header metadata */}
        <div
          style={{ transform: "translateZ(26px)" }}
          className="pointer-events-none absolute inset-x-0 top-0 z-20 px-4 pt-3.5"
        >
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[9px] tracking-[0.14em] text-zinc-300/85 uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              BKK · 13.75°N
            </span>
            <span className="font-display text-xs font-bold tracking-tight text-white/95">
              HK<span className="text-emerald-400">.</span>
            </span>
          </div>
          <p className="mt-1.5 text-center font-mono text-[9px] font-medium tracking-[0.26em] text-emerald-100/85 uppercase">
            Full-Stack Developer
          </p>
        </div>

        {/* Depth Layer 3 (floating 42px above card): 4-point SVG sparkles */}
        <motion.div
          aria-hidden="true"
          style={{
            y: prefersReducedMotion ? 0 : sparkleY,
            z: prefersReducedMotion ? 0 : 42,
          }}
          className="pointer-events-none absolute right-2 top-[34%] z-20 will-change-transform"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 1.14, 1], rotate: [0, 8, 0] }
            }
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            <FourPointSparkle
              from="#ecfdf5"
              to="#10b981"
              className="h-8 w-8 drop-shadow-[0_6px_16px_rgba(16,185,129,0.55)] sm:h-9 sm:w-9"
            />
            <FourPointSparkle
              from="#a7f3d0"
              to="#059669"
              className="absolute -right-1.5 -top-3.5 h-5 w-5 opacity-95 drop-shadow-[0_4px_10px_rgba(52,211,153,0.45)]"
            />
          </motion.div>
        </motion.div>

        <motion.div
          aria-hidden="true"
          style={{
            y: prefersReducedMotion ? 0 : sparkleY,
            z: prefersReducedMotion ? 0 : 38,
          }}
          className="pointer-events-none absolute bottom-[22%] left-3 z-20 will-change-transform"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: [1, 0.88, 1], rotate: [0, -10, 0] }
            }
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <FourPointSparkle
              from="#ffffff"
              to="#34d399"
              className="h-4 w-4 opacity-90 drop-shadow-[0_3px_10px_rgba(16,185,129,0.45)]"
            />
          </motion.div>
        </motion.div>

        {/* Depth Layer 4 (floating 54px above card): aligned horizontal glass nameplate + UX CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: prefersReducedMotion ? 0.01 : 0.58, delay: 0.38, ease: EDITORIAL_EASE }}
          style={{
            y: prefersReducedMotion ? 0 : nameplateY,
            z: prefersReducedMotion ? 0 : 54,
          }}
          className="absolute inset-x-3 bottom-3 z-30 will-change-transform"
        >
          <div className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-400/30 bg-[#09090b]/82 px-3.5 py-2.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] backdrop-blur-md">
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-bold leading-tight tracking-tight text-white">
                Htoo Aung Khant
              </p>
              <p className="mt-0.5 truncate font-mono text-[10px] tracking-wide text-emerald-300/90">
                Web · Mobile · C
              </p>
            </div>

            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              aria-label="Scroll to contact section"
              className="group/btn inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-1 font-mono text-[10px] font-medium text-emerald-200 transition-all duration-150 hover:bg-emerald-400 hover:text-zinc-950 active:scale-[0.96]"
            >
              <span>Connect</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
