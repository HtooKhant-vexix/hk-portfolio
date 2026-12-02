"use client";

import { motion, useReducedMotion, useTransform } from "motion/react";
import { Cpu, Layers, ShieldCheck, Smartphone } from "lucide-react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { useLenisScroll } from "@/components/motion/smooth-scroll";

interface HeroParallaxProps {
  ready: boolean;
}

export function HeroParallax({ ready }: HeroParallaxProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useLenisScroll();

  // Three distinct Lenis parallax planes
  const backLayerY = useTransform(scrollY, [0, 650], [0, -45]);
  const midLayerY = useTransform(scrollY, [0, 650], [0, -105]);
  const frontLayerY = useTransform(scrollY, [0, 650], [0, -175]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24, scale: 0.97 }}
      animate={ready ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.97 }}
      transition={{ duration: prefersReducedMotion ? 0.01 : 0.65, delay: 0.22, ease: EDITORIAL_EASE }}
      className="relative mx-auto w-full max-w-md py-6 lg:max-w-none"
    >
      {/* Back Plane (slowest parallax) */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : backLayerY }}
        className="ml-auto w-[88%] rounded-2xl border border-border/80 bg-surface/75 p-4 shadow-sm will-change-transform"
      >
        <div className="flex items-center justify-between font-mono text-[10px] text-ink-subtle">
          <span>SYSTEMS &amp; CREDENTIALS</span>
          <span className="text-accent-fg">42 BANGKOK</span>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[11px] text-ink-muted">
          <div className="rounded-lg border border-border bg-background/80 px-2.5 py-2">
            ITPEC Certified
          </div>
          <div className="rounded-lg border border-border bg-background/80 px-2.5 py-2">
            B.Sc. CS (UoPeople)
          </div>
        </div>
      </motion.div>

      {/* Middle Plane (core engineering snapshot, 2x parallax) */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : midLayerY }}
        className="relative z-10 -mt-6 w-[92%] rounded-2xl border border-emerald-500/25 bg-surface p-5 shadow-[0_20px_50px_-16px_rgba(0,0,0,0.22)] will-change-transform dark:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06),0_24px_60px_-18px_rgba(0,0,0,0.75)]"
      >
        <div className="flex items-center justify-between border-b border-border pb-3">
          <div className="flex items-center gap-2 font-mono text-xs text-ink">
            <Layers className="h-3.5 w-3.5 text-accent" />
            <span>Production Architecture</span>
          </div>
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-accent-fg">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            Live
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
          <div className="rounded-xl border border-border bg-background/85 p-3">
            <Cpu className="h-4 w-4 text-accent" />
            <p className="mt-2 font-medium text-ink">Web &amp; Cloud</p>
            <p className="mt-0.5 font-mono text-[10px] text-ink-subtle">Next.js · Node · AWS</p>
          </div>
          <div className="rounded-xl border border-border bg-background/85 p-3">
            <Smartphone className="h-4 w-4 text-accent" />
            <p className="mt-2 font-medium text-ink">Mobile &amp; IoT</p>
            <p className="mt-0.5 font-mono text-[10px] text-ink-subtle">React Native · MQTT</p>
          </div>
        </div>
      </motion.div>

      {/* Front Plane (fastest parallax floating pills) */}
      <motion.div
        style={{ y: prefersReducedMotion ? 0 : frontLayerY }}
        className="relative z-20 -mt-5 ml-auto flex w-fit flex-wrap items-center justify-end gap-2 pr-2 will-change-transform"
      >
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-surface px-3 py-1.5 font-mono text-[11px] font-medium text-accent-fg shadow-lg">
          <ShieldCheck className="h-3.5 w-3.5" />
          20+ Fuel Stations
        </span>
        <span className="rounded-full border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-ink shadow-lg">
          Web · Mobile · C
        </span>
      </motion.div>
    </motion.div>
  );
}
