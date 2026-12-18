"use client";

import { AnimatePresence, motion, useReducedMotion, useTransform } from "motion/react";
import { ArrowUpRight, Code2, Command, MapPin } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { EDITORIAL_EASE, FadeIn } from "@/components/motion/fade-in";
import { useLenisScroll } from "@/components/motion/smooth-scroll";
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
    <span className="font-mono text-2xl font-semibold tracking-tight text-white tabular-nums">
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
    <section id="skills" className="scroll-mt-24 space-y-10">
      {/* Bold Centered Headline */}
      <FadeIn className="mx-auto max-w-2xl text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-accent-fg">
          <Code2 className="h-3.5 w-3.5 text-accent" />
          <span>About &amp; Technical Stack</span>
        </p>
        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Engineering from bare-metal C to production cloud.
        </h2>
        <p className="mt-3 text-base leading-relaxed text-ink-muted">
          Combining full-stack TypeScript web platforms, offline-resilient mobile &amp; IoT apps,
          and 42 Bangkok systems rigor.
        </p>
      </FadeIn>

      {/* Split Card: Dark Gradient Visual (Left) + Light Editorial Copy & Stack (Right) */}
      <div className="overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_24px_60px_-24px_rgba(9,9,11,0.12)]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Dark Gradient Telemetry Panel */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.55, ease: EDITORIAL_EASE }}
            className="relative flex flex-col justify-between gap-8 overflow-hidden bg-[#09090b] p-6 text-white sm:p-8 lg:col-span-5"
          >
            <div
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(circle at 20% 15%, rgba(16, 185, 129, 0.28), transparent 62%), radial-gradient(circle at 85% 90%, rgba(20, 184, 166, 0.16), transparent 55%)",
              }}
              className="pointer-events-none absolute inset-0"
            />

            <div className="relative z-10 flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-emerald-300">
                <MapPin className="h-3.5 w-3.5" />
                <span>Bangkok · ICT</span>
              </span>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-200">
                UTC+7
              </span>
            </div>

            {/* Orbital Radar & Live Clock */}
            <div className="relative z-10 flex items-center gap-5">
              <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
                <span className="absolute inset-0 rounded-full border border-emerald-500/20" />
                <span className="absolute inset-3 rounded-full border border-emerald-500/25" />
                <span className="absolute inset-6 rounded-full border border-emerald-500/30" />

                {!prefersReducedMotion && (
                  <span className="absolute inset-0 animate-[spin_6s_linear_infinite] rounded-full bg-[conic-gradient(from_0deg,transparent_0deg,rgba(16,185,129,0.32)_55deg,transparent_85deg)] motion-reduce:animate-none" />
                )}

                <span className="relative flex h-3.5 w-3.5 items-center justify-center">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/65" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 ring-2 ring-[#09090b]" />
                </span>
              </div>

              <div>
                <LiveRadarClock />
                <p className="mt-1 font-mono text-xs text-zinc-400">{PROFILE.location}</p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-300">
                  Open to remote, hybrid, and international relocation roles worldwide.
                </p>
              </div>
            </div>

            {/* Command Launcher Pill inside dark panel */}
            <div className="relative z-10 flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3">
              <div className="min-w-0">
                <p className="font-mono text-[10px] uppercase tracking-wider text-emerald-300">
                  Keyboard-First UX
                </p>
                <p className="truncate text-xs text-zinc-300">Jump to any section or case study</p>
              </div>
              <button
                type="button"
                onClick={onOpenCommandMenu}
                aria-label="Open command menu (Cmd+K)"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-3 py-1.5 font-mono text-xs font-semibold text-emerald-200 transition-colors hover:bg-emerald-400 hover:text-zinc-950"
              >
                <Command className="h-3.5 w-3.5" />
                <span>⌘K</span>
              </button>
            </div>
          </motion.div>

          {/* Right: Editorial Copy + Interactive Filtered Stack */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: prefersReducedMotion ? 0.01 : 0.55, ease: EDITORIAL_EASE }}
            className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-accent-fg">
                    Technical Toolkit
                  </span>
                  <h3 className="mt-1 font-display text-xl font-bold text-ink">
                    Built for Production Reliability
                  </h3>
                </div>

                <Link
                  href="/resume"
                  className="inline-flex items-center gap-1 font-mono text-xs font-medium text-accent-fg underline-offset-4 hover:underline"
                >
                  <span>Full Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <p className="text-sm leading-relaxed text-ink-muted">
                Whether shipping multi-station fuel management networks in Node.js and PostgreSQL,
                real-time MQTT/Modbus mobile apps in React Native, or memory-safe C algorithms at
                42 Bangkok, I focus on deterministic state, clean interfaces, and resilient sync.
              </p>

              {/* Filter Tabs */}
              <div className="inline-flex flex-wrap gap-1 rounded-2xl border border-border bg-background p-1 sm:rounded-full">
                {["All", ...SKILL_GROUPS.map((g) => g.category)].map((tab) => {
                  const active = skillFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setSkillFilter(tab)}
                      className={`relative rounded-full px-3 py-1 font-mono text-[11px] transition-colors ${
                        active ? "font-medium text-ink" : "text-ink-muted hover:text-ink"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="bentoSkillTab"
                          transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                          className="absolute inset-0 rounded-full bg-surface shadow-xs"
                        />
                      )}
                      <span className="relative z-10">{tab}</span>
                    </button>
                  );
                })}
              </div>
            </div>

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
                    className="rounded-xl border border-border bg-background/80 p-3.5"
                  >
                    <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-ink-subtle">
                      {group.category}
                    </div>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-md border border-border bg-surface px-2 py-0.5 font-mono text-[11px] text-ink transition-colors hover:border-emerald-600/40 hover:text-accent-fg"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Horizontal Auto-Scrolling Marquee of Pill Tags */}
      <motion.div
        style={{ skewX: prefersReducedMotion ? 0 : marqueeSkew }}
        className="group relative space-y-2.5 overflow-hidden py-2 will-change-transform [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
      >
        <div className="flex w-max animate-marquee-left">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-2.5 pr-2.5">
              {MARQUEE_ROW_ONE.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs font-medium text-ink shadow-2xs transition-colors hover:border-emerald-600/40 hover:text-accent-fg"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="flex w-max animate-marquee-right">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 gap-2.5 pr-2.5">
              {MARQUEE_ROW_TWO.map((item) => (
                <span
                  key={`${dup}-${item}`}
                  className="rounded-full border border-border bg-surface px-3.5 py-1.5 font-mono text-xs text-ink-muted shadow-2xs transition-colors hover:border-emerald-600/40 hover:text-accent-fg"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
