"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Check, Cpu, Database, RefreshCw, Terminal } from "lucide-react";
import { useRef, useState } from "react";
import { EDITORIAL_EASE, FadeIn } from "@/components/motion/fade-in";

interface ProcessStep {
  id: string;
  number: string;
  label: string;
  title: string;
  description: string;
  tag: string;
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    id: "constraints",
    number: "01",
    label: "Constraints",
    title: "Map real-world failure modes first",
    description:
      "Before writing UI or schemas, I model what breaks in production: dropped rural ISP connections at fuel stations, duplicate webhook bursts, or strict memory ceilings.",
    tag: "Edge-Case Modeling",
  },
  {
    id: "local-first",
    number: "02",
    label: "Architecture",
    title: "Build offline-first & idempotent flows",
    description:
      "Critical operations never block on unstable networks. Station kiosks persist shift ledgers locally and reconcile deterministically with PostgreSQL on reconnect.",
    tag: "Deterministic Sync",
  },
  {
    id: "safety",
    number: "03",
    label: "Precision",
    title: "Enforce strict types and zero leaks",
    description:
      "From Valgrind-clean C allocators at 42 Bangkok to end-to-end TypeScript contracts in Next.js App Router, invariants are verified rather than assumed.",
    tag: "Systems Discipline",
  },
  {
    id: "telemetry",
    number: "04",
    label: "Delivery",
    title: "Ship fast, observable interfaces",
    description:
      "Server-rendered storefronts, throttled MQTT streams, and clear operator dashboards keep frame rates locked at 60fps while surfacing actionable telemetry.",
    tag: "60fps Production UI",
  },
];

function StepPreview({ stepId }: { stepId: string }) {
  if (stepId === "constraints") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-lg border border-border bg-background/80 px-3 py-2 font-mono text-xs text-zinc-300">
          <span className="truncate">Why did shift sync drop mid-batch?</span>
          <span className="ml-1 inline-block h-3.5 w-0.5 animate-pulse bg-accent" />
        </div>
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="rounded-lg border border-amber-500/20 bg-amber-500/10 p-2.5 text-amber-200">
            ISP timeout · Retry #2
          </div>
          <div className="rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-2.5 text-emerald-300">
            Idempotent key verified
          </div>
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-500">
          <Terminal className="h-3.5 w-3.5 text-accent" />
          <span>0 duplicate ledger rows</span>
        </div>
      </div>
    );
  }

  if (stepId === "local-first") {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="inline-flex items-center gap-1.5 font-mono text-emerald-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            LAN Kiosk Active
          </span>
          <span className="font-mono text-[11px] text-zinc-500">Queue: 3 shifts</span>
        </div>
        <div className="flex items-center justify-between gap-2 rounded-lg border border-border bg-background/80 p-3 text-xs">
          <div className="flex items-center gap-2 text-zinc-200">
            <Database className="h-4 w-4 text-accent" />
            <span>Local SQLite</span>
          </div>
          <RefreshCw className="h-3.5 w-3.5 text-accent" />
          <div className="rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
            Central PG
          </div>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-zinc-800">
          <div className="h-full w-3/4 rounded-full bg-accent" />
        </div>
      </div>
    );
  }

  if (stepId === "safety") {
    return (
      <div className="space-y-2.5 font-mono text-xs">
        <div className="rounded-lg border border-border bg-background/90 p-3 text-zinc-300">
          <div className="text-zinc-500">$ valgrind --leak-check=full ./push_swap</div>
          <div className="mt-1.5 text-emerald-300">
            All heap blocks were freed -- no leaks are possible
          </div>
          <div className="mt-1 text-zinc-400">ERROR SUMMARY: 0 errors from 0 contexts</div>
        </div>
        <div className="flex items-center justify-between text-[11px] text-zinc-400">
          <span className="inline-flex items-center gap-1 text-emerald-300">
            <Check className="h-3.5 w-3.5" /> 42 Norminette OK
          </span>
          <span>Strict TypeScript</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs">
        <span className="inline-flex items-center gap-1.5 font-mono text-zinc-300">
          <Cpu className="h-3.5 w-3.5 text-accent" />
          MQTT Telemetry Bridge
        </span>
        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[11px] text-emerald-300">
          60 fps
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2 text-center font-mono text-[11px]">
        <div className="rounded-lg border border-border bg-background/80 p-2">
          <div className="text-zinc-500">Stations</div>
          <div className="mt-0.5 text-sm font-semibold text-zinc-100">20+</div>
        </div>
        <div className="rounded-lg border border-border bg-background/80 p-2">
          <div className="text-zinc-500">P95 Sync</div>
          <div className="mt-0.5 text-sm font-semibold text-emerald-300">120ms</div>
        </div>
        <div className="rounded-lg border border-border bg-background/80 p-2">
          <div className="text-zinc-500">Uptime</div>
          <div className="mt-0.5 text-sm font-semibold text-zinc-100">99.9%</div>
        </div>
      </div>
    </div>
  );
}

export function ProcessDeck() {
  const prefersReducedMotion = useReducedMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReducedMotion) return;
    const nextIndex = Math.min(
      PROCESS_STEPS.length - 1,
      Math.max(0, Math.floor(latest * PROCESS_STEPS.length))
    );
    if (nextIndex !== activeIndex) {
      setActiveIndex(nextIndex);
    }
  });

  const activeStep = PROCESS_STEPS[activeIndex];

  if (prefersReducedMotion) {
    return (
      <section className="space-y-8">
        <FadeIn>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">Methodology</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-100">
            How I engineer resilient software
          </h2>
        </FadeIn>

        <div className="grid gap-4 md:grid-cols-2">
          {PROCESS_STEPS.map((step) => (
            <div key={step.id} className="rounded-xl border border-border bg-surface p-6">
              <div className="flex items-center justify-between font-mono text-xs text-accent">
                <span>
                  {step.number} · {step.label}
                </span>
                <span className="text-zinc-500">{step.tag}</span>
              </div>
              <h3 className="mt-2 text-lg font-semibold text-zinc-100">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.description}</p>
              <div className="mt-4">
                <StepPreview stepId={step.id} />
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <FadeIn>
        <p className="font-mono text-xs uppercase tracking-wider text-accent">Methodology</p>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-100">
          How I engineer resilient software
        </h2>
      </FadeIn>

      {/* Tall sticky scroll track on desktop; compact interactive stepper on mobile */}
      <div ref={trackRef} className="relative md:h-[220vh]">
        <div className="md:sticky md:top-28">
          <div className="grid items-center gap-8 rounded-2xl border border-border bg-surface/70 p-6 backdrop-blur-xs md:grid-cols-2 md:p-8">
            {/* Left: Stacked 3D Card Deck */}
            <div className="relative h-64 sm:h-68">
              <AnimatePresence mode="popLayout" initial={false}>
                {PROCESS_STEPS.map((step, idx) => {
                  const offset = idx - activeIndex;
                  if (offset < 0 || offset > 2) return null;

                  const isFront = offset === 0;

                  return (
                    <motion.div
                      key={step.id}
                      onClick={() =>
                        setActiveIndex((prev) => (prev + 1) % PROCESS_STEPS.length)
                      }
                      initial={{
                        opacity: 0,
                        y: 28,
                        scale: 0.94,
                        rotate: 2,
                      }}
                      animate={{
                        opacity: isFront ? 1 : 1 - offset * 0.25,
                        y: offset * 12,
                        scale: 1 - offset * 0.04,
                        rotate: offset * 1.6,
                        zIndex: PROCESS_STEPS.length - offset,
                      }}
                      exit={{
                        opacity: 0,
                        y: -36,
                        scale: 0.96,
                        rotate: -4,
                      }}
                      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
                      className={`absolute inset-x-0 top-0 rounded-xl border bg-surface p-5 shadow-2xl ${
                        isFront
                          ? "cursor-pointer border-emerald-500/35"
                          : "pointer-events-none border-border"
                      }`}
                    >
                      <div className="mb-3 flex items-center justify-between font-mono text-xs">
                        <span className="text-accent">
                          {step.number}/0{PROCESS_STEPS.length} · {step.label}
                        </span>
                        <span className="rounded-full border border-border bg-background px-2 py-0.5 text-[10px] text-zinc-400">
                          {step.tag}
                        </span>
                      </div>
                      <StepPreview stepId={step.id} />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Right: Blur-Fade Editorial Copy & Interactive Timeline */}
            <div className="flex flex-col justify-between space-y-6">
              <div className="min-h-36">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeStep.id}
                    initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={{ opacity: 0, y: -10, filter: "blur(6px)" }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  >
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">
                      Step {activeStep.number} — {activeStep.label}
                    </p>
                    <h3 className="mt-2 text-xl font-semibold tracking-tight text-zinc-100 sm:text-2xl">
                      {activeStep.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                      {activeStep.description}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Interactive Timeline Stepper */}
              <div className="space-y-3">
                <div className="relative flex items-center justify-between">
                  <div className="absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-border" />
                  <motion.div
                    className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 bg-accent"
                    animate={{
                      width: `${(activeIndex / (PROCESS_STEPS.length - 1)) * 100}%`,
                    }}
                    transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
                  />
                  {PROCESS_STEPS.map((step, idx) => {
                    const isActive = idx === activeIndex;
                    const isPassed = idx <= activeIndex;
                    return (
                      <button
                        key={step.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Select step ${step.number}: ${step.label}`}
                        aria-current={isActive ? "step" : undefined}
                        className="relative z-10 flex h-8 w-8 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                      >
                        {isActive && (
                          <motion.span
                            layoutId="processStepHalo"
                            transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                            className="absolute inset-0 rounded-full bg-emerald-500/20 ring-1 ring-emerald-500/50"
                          />
                        )}
                        <span
                          className={`relative h-2.5 w-2.5 rounded-full transition-colors duration-200 ${
                            isPassed ? "bg-accent" : "bg-zinc-700 hover:bg-zinc-500"
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                <div className="flex justify-between font-mono text-[11px] text-zinc-500">
                  {PROCESS_STEPS.map((step, idx) => (
                    <button
                      key={step.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`transition-colors ${
                        idx === activeIndex ? "text-emerald-300" : "hover:text-zinc-300"
                      }`}
                    >
                      {step.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
