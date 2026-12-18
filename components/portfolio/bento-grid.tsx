"use client";

import { AnimatePresence, motion, useReducedMotion, useTransform } from "motion/react";
import { ArrowUpRight, Code2, Command, MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { EDITORIAL_EASE, FadeIn } from "@/components/motion/fade-in";
import { useLenisScroll } from "@/components/motion/smooth-scroll";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { PROFILE, SKILL_GROUPS } from "@/data/portfolio";

interface BentoGridProps {
  onOpenCommandMenu: () => void;
}

const MARQUEE_ROW_ONE = [
  "Next.js (App Router)",
  "React 19",
  "React Native / Expo",
  "TypeScript",
  "Tailwind CSS v4",
  "Zustand / RTK",
  "Motion",
  "MedusaJS v2",
];

const MARQUEE_ROW_TWO = [
  "Node.js",
  "NestJS / Express",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Prisma",
  "C (42 Norm)",
  "AWS EC2",
  "MQTT & Modbus",
  "Docker",
];

function LiveRadarClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Bangkok",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(formatter.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-2xl font-semibold tracking-tight text-ink tabular-nums">
      {time || "--:--:--"}
    </span>
  );
}

export function BentoGrid({ onOpenCommandMenu }: BentoGridProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollVelocity } = useLenisScroll();
  const marqueeSkew = useTransform(scrollVelocity, [-45, 0, 45], [-2.5, 0, 2.5]);
  const [skillFilter, setSkillFilter] = useState<string>("All");

  const visibleSkillGroups =
    skillFilter === "All"
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.category === skillFilter);

  return (
    <section id="skills" className="scroll-mt-24 space-y-8">
      <FadeIn className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent-fg">
            Capabilities &amp; Craft
          </p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
            Engineering Stack in Motion
          </h2>
        </div>
        <p className="max-w-md text-sm text-ink-muted">
          Full-stack web, cross-platform mobile, and systems tools built for production reliability.
        </p>
      </FadeIn>

      <div className="grid grid-cols-1 gap-x-4 gap-y-7 pt-4 md:grid-cols-6">
        {/* Tile 1 (6 cols): Dual-Track Marquee & Interactive Stack Filter */}
        <FadeIn delay={0.04} className="min-w-0 md:col-span-6">
          <SpotlightCard orbIcon={<Code2 className="h-4 w-4" />} className="!p-5 sm:!p-6">
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pr-20 sm:pr-24">
                <div>
                  <span className="font-mono text-xs text-accent-fg">Technical Stack</span>
                  <h3 className="mt-1 font-display text-lg font-semibold text-ink">
                    Full-Stack, Mobile &amp; Systems Toolkit
                  </h3>
                </div>

                <div className="flex flex-wrap gap-1 rounded-2xl border border-border bg-background p-1 sm:rounded-full">
                  {["All", ...SKILL_GROUPS.map((g) => g.category)].map((tab) => {
                    const active = skillFilter === tab;
                    return (
                      <button
                        key={tab}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSkillFilter(tab)}
                        className={`relative rounded-full px-2.5 py-1 font-mono text-[10px] transition-colors ${
                          active ? "text-ink" : "text-ink-muted hover:text-ink"
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="bentoSkillTab"
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                            className="absolute inset-0 rounded-full bg-surface-hover dark:bg-zinc-800"
                          />
                        )}
                        <span className="relative z-10">{tab}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Dual-Track Seam-Free Infinite Marquee with Lenis Velocity Skew */}
              <motion.div
                style={{ skewX: prefersReducedMotion ? 0 : marqueeSkew }}
                className="relative space-y-2 overflow-hidden py-1 will-change-transform [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]"
              >
                <div className="flex w-max animate-marquee-left">
                  {[0, 1].map((dup) => (
                    <div key={dup} className="flex shrink-0 gap-2 pr-2">
                      {MARQUEE_ROW_ONE.map((item) => (
                        <span
                          key={`${dup}-${item}`}
                          className="rounded-full border border-border bg-background/90 px-3 py-1 font-mono text-xs text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
                <div className="flex w-max animate-marquee-right">
                  {[0, 1].map((dup) => (
                    <div key={dup} className="flex shrink-0 gap-2 pr-2">
                      {MARQUEE_ROW_TWO.map((item) => (
                        <span
                          key={`${dup}-${item}`}
                          className="rounded-full border border-border bg-background/90 px-3 py-1 font-mono text-xs text-ink-muted transition-colors hover:border-emerald-500/40 hover:text-accent-fg"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Categorized Stack Grid */}
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={skillFilter}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.22,
                    ease: EDITORIAL_EASE,
                  }}
                  className={`grid gap-3 ${
                    visibleSkillGroups.length === 1 ? "grid-cols-1" : "sm:grid-cols-3"
                  }`}
                >
                  {visibleSkillGroups.map((group) => (
                    <div
                      key={group.category}
                      className="rounded-xl border border-border bg-background/70 p-3.5"
                    >
                      <div className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                        {group.category}
                      </div>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {group.items.map((skill) => (
                          <span
                            key={skill}
                            className="rounded border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Tile 2 (3 cols): Bangkok Radar & Live Clock */}
        <FadeIn delay={0.08} className="min-w-0 md:col-span-3">
          <SpotlightCard orbIcon={<MapPin className="h-4 w-4" />} sideNotches={false} className="!p-5 sm:!p-6">
            <div className="flex h-full flex-col justify-between gap-5">
              <div className="flex items-center justify-between pr-20">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-fg">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Bangkok · ICT</span>
                </span>
                <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-accent-fg">
                  UTC+7
                </span>
              </div>

              <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-6">
                {/* Animated Orbital Radar */}
                <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                  <span className="absolute inset-0 rounded-full border border-emerald-500/20" />
                  <span className="absolute inset-3 rounded-full border border-emerald-500/25" />
                  <span className="absolute inset-6 rounded-full border border-emerald-500/30" />

                  {!prefersReducedMotion && (
                    <span className="absolute inset-0 animate-[spin_6s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(16,185,129,0.28)_55deg,transparent_85deg)] motion-reduce:animate-none" />
                  )}

                  <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/65" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-accent ring-2 ring-surface" />
                  </span>
                </div>

                <div>
                  <LiveRadarClock />
                  <p className="mt-1 font-mono text-xs text-ink-subtle">{PROFILE.location}</p>
                  <p className="mt-2 text-xs text-ink-muted">
                    Based in Bangkok (UTC+7) — open to remote, hybrid, and on-site roles worldwide.
                  </p>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>

        {/* Tile 3 (3 cols): Interactive Command Palette Launcher */}
        <FadeIn delay={0.12} className="min-w-0 md:col-span-3">
          <SpotlightCard orbIcon={<Command className="h-4 w-4" />} sideNotches={false} className="!p-5 sm:!p-6">
            <div className="flex h-full flex-col justify-between gap-4">
              <div className="flex items-center justify-between pr-20">
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent-fg">
                  <Command className="h-3.5 w-3.5" />
                  <span>Keyboard-First UX</span>
                </span>
                <button
                  type="button"
                  onClick={onOpenCommandMenu}
                  className="inline-flex items-center gap-1 font-mono text-[11px] text-ink-muted transition-colors hover:text-ink"
                >
                  <span>Launch</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={onOpenCommandMenu}
                aria-label="Open command menu (Cmd+K)"
                className="group/keys flex items-center justify-center gap-3 rounded-xl py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
              >
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-border bg-background font-mono text-xl font-semibold text-ink shadow-[0_4px_0_0_var(--border)] transition-transform duration-150 group-hover/keys:translate-y-0.5 group-hover/keys:shadow-[0_2px_0_0_var(--border)]">
                  ⌘
                </span>
                <span className="font-mono text-sm text-ink-subtle">+</span>
                <span className="inline-flex h-14 w-14 items-center justify-center rounded-xl border border-emerald-500/35 bg-emerald-500/10 font-mono text-xl font-semibold text-accent-fg shadow-[0_4px_0_0_rgba(16,185,129,0.28)] transition-transform duration-150 group-hover/keys:translate-y-0.5 group-hover/keys:shadow-[0_2px_0_0_rgba(16,185,129,0.28)]">
                  K
                </span>
              </button>

              <div className="flex items-center justify-between gap-2 text-xs text-ink-muted">
                <span>Jump to projects, sections, or resume instantly.</span>
                <Link
                  href="/resume"
                  className="shrink-0 font-mono text-accent-fg underline-offset-4 hover:underline"
                >
                  Resume ↗
                </Link>
              </div>
            </div>
          </SpotlightCard>
        </FadeIn>
      </div>
    </section>
  );
}
