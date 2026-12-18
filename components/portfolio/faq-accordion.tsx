"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Plus } from "lucide-react";
import { useState } from "react";
import { EDITORIAL_EASE, FadeIn } from "@/components/motion/fade-in";

const FAQ_ITEMS = [
  {
    q: "What roles and work arrangements are you open to?",
    a: "I am open to Full-Stack Software Developer, Frontend/Next.js, and Mobile/IoT Engineer roles — available for worldwide remote teams as well as hybrid or on-site relocation.",
  },
  {
    q: "How does your 42 Bangkok training complement production full-stack work?",
    a: "At 42 Bangkok (KMITL), every project is peer-evaluated in C and Unix systems with strict memory and complexity constraints. That low-level discipline carries directly into how I design predictable TypeScript architectures, serial/IoT protocols, and idempotent APIs.",
  },
  {
    q: "Why are some flagship case studies marked as internal source?",
    a: "The Fuel Station Management System (20+ active stations) and Smart Home IoT / GuideMigo apps were engineered for commercial employers with proprietary hardware and private backends. I share architecture breakdowns here alongside 10+ public archive builds with live demos and Git repos.",
  },
  {
    q: "What is your typical turnaround for technical interviews or take-home builds?",
    a: "Based in Bangkok (UTC+7), I reply to messages within 24 hours and can overlap across APAC, European, and US morning hours for technical discussions or live pairing.",
  },
] as const;

export function FaqAccordion() {
  const prefersReducedMotion = useReducedMotion();
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <FadeIn delay={0.14} className="pt-4">
      <div className="mb-4 flex items-center justify-between gap-2">
        <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
          Engineering &amp; Role FAQ
        </h3>
        <span className="font-mono text-[10px] text-accent-fg">
          {FAQ_ITEMS.length} Questions
        </span>
      </div>

      <div className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-surface/90">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIndex === idx;
          const panelId = `faq-panel-${idx}`;
          const buttonId = `faq-button-${idx}`;

          return (
            <div key={item.q}>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-surface-hover/60 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-accent sm:px-6"
              >
                <span className="font-display text-sm font-semibold text-ink sm:text-base">
                  {item.q}
                </span>
                <motion.span
                  aria-hidden="true"
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EDITORIAL_EASE }}
                  className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-border bg-background text-accent-fg"
                >
                  <Plus className="h-3.5 w-3.5" />
                </motion.span>
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EDITORIAL_EASE }}
                    className="px-5 pb-5 text-sm leading-relaxed text-ink-muted sm:px-6"
                  >
                    {item.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </FadeIn>
  );
}
