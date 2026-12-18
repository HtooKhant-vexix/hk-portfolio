"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import { type PointerEvent, useId, useRef, useState } from "react";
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
  const { scrollTo } = useLenisScroll();
  const stageRef = useRef<HTMLDivElement>(null);
  const [hovered, setHovered] = useState(false);
  const [touchActive, setTouchActive] = useState(false);

  // Element-scoped native scroll parallax (works reliably on both desktop Lenis & iOS Safari touch scroll)
  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });

  const backPlateScrollY = useTransform(scrollYProgress, [0, 1], [12, -12]);
  const cardY = useTransform(scrollYProgress, [0, 1], [-8, 24]);
  const imageScrollY = useTransform(scrollYProgress, [0, 1], [-10, 14]);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.06]);
  const sparkleScrollY = useTransform(scrollYProgress, [0, 1], [14, -22]);
  const nameplateScrollY = useTransform(scrollYProgress, [0, 1], [10, -14]);

  // Interactive 3D perspective & multi-plane depth offsets (mouse hover + touch tilt on phones)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, TILT_SPRING);
  const smoothY = useSpring(pointerY, TILT_SPRING);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-10, 10]);
  const backPlateShiftX = useTransform(smoothX, [-0.5, 0.5], [12, -12]);
  const backPlateShiftY = useTransform(smoothY, [-0.5, 0.5], [10, -10]);
  const imageShiftX = useTransform(smoothX, [-0.5, 0.5], [-7, 7]);
  const imageShiftY = useTransform(smoothY, [-0.5, 0.5], [-7, 7]);
  const sparkleShiftX = useTransform(smoothX, [-0.5, 0.5], [-12, 12]);
  const sparkleShiftY = useTransform(smoothY, [-0.5, 0.5], [-10, 10]);
  const nameplateShiftX = useTransform(smoothX, [-0.5, 0.5], [-14, 14]);
  const nameplateShiftY = useTransform(smoothY, [-0.5, 0.5], [-8, 8]);

  const backPlateY = useTransform(
    [backPlateScrollY, backPlateShiftY],
    ([scrollVal, hoverVal]: number[]) => scrollVal + hoverVal
  );
  const imageInnerY = useTransform(
    [imageScrollY, imageShiftY],
    ([scrollVal, hoverVal]: number[]) => scrollVal + hoverVal
  );
  const sparkleY = useTransform(
    [sparkleScrollY, sparkleShiftY],
    ([scrollVal, hoverVal]: number[]) => scrollVal + hoverVal
  );
  const nameplateY = useTransform(
    [nameplateScrollY, nameplateShiftY],
    ([scrollVal, hoverVal]: number[]) => scrollVal + hoverVal
  );

  const spotX = useTransform(smoothX, [-0.5, 0.5], [10, 90]);
  const spotY = useTransform(smoothY, [-0.5, 0.5], [10, 90]);
  const glareBg = useMotionTemplate`radial-gradient(320px circle at ${spotX}% ${spotY}%, rgba(110, 231, 183, 0.28), transparent 62%)`;

  const updatePointerTilt = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const nx = Math.max(-0.5, Math.min(0.5, (e.clientX - rect.left) / rect.width - 0.5));
    const ny = Math.max(-0.5, Math.min(0.5, (e.clientY - rect.top) / rect.height - 0.5));
    pointerX.set(nx);
    pointerY.set(ny);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    if (e.pointerType !== "mouse") {
      setTouchActive(true);
      updatePointerTilt(e);
    }
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion) return;
    if (e.pointerType === "mouse") {
      setHovered(true);
      updatePointerTilt(e);
    } else if (touchActive) {
      updatePointerTilt(e);
    }
  };

  const handlePointerReset = () => {
    setHovered(false);
    setTouchActive(false);
    pointerX.set(0);
    pointerY.set(0);
  };

  const isInteracting = !prefersReducedMotion && (hovered || touchActive);

  return (
    <motion.div
      ref={stageRef}
      data-hero-reveal=""
      initial={false}
      animate={ready ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 24, scale: 0.94 }}
      transition={{
        duration: prefersReducedMotion ? 0.01 : 0.64,
        delay: ready && !prefersReducedMotion ? 0.14 : 0,
        ease: EDITORIAL_EASE,
      }}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerReset}
      onPointerCancel={handlePointerReset}
      onPointerLeave={handlePointerReset}
      className="relative mx-auto w-full max-w-[290px] touch-pan-y py-2 sm:max-w-[310px] lg:max-w-[325px]"
    >
      {/* Pre-softened ambient emerald glow under card (zero blur filter pass for smooth mobile FPS) */}
      <div
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(16, 185, 129, 0.22), rgba(16, 185, 129, 0.06) 46%, transparent 72%)",
        }}
        className="pointer-events-none absolute -inset-6 rounded-full"
      />

      {/* Gentle idle breathing float (does not block transformPerspective on child tilt stage) */}
      <motion.div
        animate={ready && !prefersReducedMotion ? { y: [0, -5, 0] } : { y: 0 }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.85,
        }}
      >
        <motion.div
          animate={{ scale: isInteracting ? 1.02 : 1 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          style={{
            transformPerspective: 1000,
            y: prefersReducedMotion ? 0 : cardY,
            rotateX: prefersReducedMotion ? 0 : rotateX,
            rotateY: prefersReducedMotion ? 0 : rotateY,
          }}
          className="group relative aspect-[3/4] w-full will-change-transform"
        >
          {/* Depth Layer 0 (behind card): offset emerald depth plate */}
          <motion.div
            aria-hidden="true"
            data-hero-reveal=""
            initial={false}
            animate={ready ? { opacity: 1 } : { opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.5,
              delay: ready && !prefersReducedMotion ? 0.22 : 0,
              ease: EDITORIAL_EASE,
            }}
            style={{
              x: prefersReducedMotion ? 0 : backPlateShiftX,
              y: prefersReducedMotion ? 0 : backPlateY,
            }}
            className="pointer-events-none absolute -right-2.5 top-2.5 -bottom-2.5 left-2.5 z-0 rounded-3xl border border-emerald-500/30 bg-emerald-950/35 shadow-xl will-change-transform"
          />

          {/* Depth Layer 1 (main card face): 3:4 emerald pop-out portrait */}
          <div className="relative z-10 h-full w-full overflow-hidden rounded-3xl border border-emerald-400/35 bg-[#09090b] shadow-[0_24px_60px_-16px_rgba(0,0,0,0.5),0_0_36px_-14px_rgba(16,185,129,0.28)] transition-colors duration-200 group-hover:border-emerald-400/60 dark:shadow-[0_28px_72px_-16px_rgba(0,0,0,0.9),0_0_42px_-14px_rgba(16,185,129,0.3)]">
            {/* Optical inner image counter-parallax */}
            <motion.div
              style={{
                x: prefersReducedMotion ? 0 : imageShiftX,
                y: prefersReducedMotion ? 0 : imageInnerY,
                scale: prefersReducedMotion ? 1.01 : imageScale,
              }}
              className="absolute inset-0 will-change-transform"
            >
              <div className="relative h-full w-full transition-transform duration-300 ease-out group-hover:scale-[1.04]">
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
              </div>
            </motion.div>

            {/* Interactive specular glare highlight (mouse hover + active touch drag) */}
            {!prefersReducedMotion && (
              <motion.div
                aria-hidden="true"
                initial={false}
                animate={{ opacity: isInteracting ? 1 : 0 }}
                transition={{ duration: 0.22 }}
                style={{ background: glareBg }}
                className="pointer-events-none absolute inset-0"
              />
            )}

            {/* Crisp 3D glass rim bevel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-white/15"
            />
          </div>

          {/* Depth Layer 2 (floating header metadata) */}
          <div className="pointer-events-none absolute inset-x-0 top-0 z-20 px-4 pt-3.5">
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

          {/* Depth Layer 3: 4-point SVG sparkles */}
          <motion.div
            aria-hidden="true"
            data-hero-reveal=""
            initial={false}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.45,
              delay: ready && !prefersReducedMotion ? 0.3 : 0,
              ease: EDITORIAL_EASE,
            }}
            style={{
              x: prefersReducedMotion ? 0 : sparkleShiftX,
              y: prefersReducedMotion ? 0 : sparkleY,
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
            data-hero-reveal=""
            initial={false}
            animate={ready ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.5 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.45,
              delay: ready && !prefersReducedMotion ? 0.34 : 0,
              ease: EDITORIAL_EASE,
            }}
            style={{
              x: prefersReducedMotion ? 0 : sparkleShiftX,
              y: prefersReducedMotion ? 0 : sparkleY,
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

          {/* Depth Layer 4: aligned horizontal glass nameplate + UX CTA */}
          <motion.div
            data-hero-reveal=""
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
            transition={{
              duration: prefersReducedMotion ? 0.01 : 0.5,
              delay: ready && !prefersReducedMotion ? 0.26 : 0,
              ease: EDITORIAL_EASE,
            }}
            className="absolute inset-x-3 bottom-3 z-30"
          >
            <motion.div
              style={{
                x: prefersReducedMotion ? 0 : nameplateShiftX,
                y: prefersReducedMotion ? 0 : nameplateY,
              }}
              className="flex items-center justify-between gap-2 rounded-2xl border border-emerald-400/30 bg-[#09090b]/90 px-3.5 py-2.5 shadow-[0_14px_34px_-10px_rgba(0,0,0,0.85)] will-change-transform"
            >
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
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
