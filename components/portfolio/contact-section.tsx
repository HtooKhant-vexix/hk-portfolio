"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, CheckCircle2, Copy, FileText, Mail, Send } from "lucide-react";
import Link from "next/link";
import { useActionState, useEffect, useState } from "react";
import { type ContactFormState, sendContactMessage } from "@/app/actions/contact";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { LinkedInIcon } from "@/components/portfolio/social-icons";
import { PROFILE } from "@/data/portfolio";

const INITIAL_STATE: ContactFormState = {
  status: "idle",
  message: "",
  submissionId: 0,
};

const AVAILABILITY_BADGES = [
  "Open to Full-Stack Developer Roles",
  "Worldwide Remote · Hybrid · Relocation",
];

export function ContactSection() {
  const prefersReducedMotion = useReducedMotion();
  const [state, formAction, isPending] = useActionState(sendContactMessage, INITIAL_STATE);
  const [badgeIndex, setBadgeIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setBadgeIndex((prev) => (prev + 1) % AVAILABILITY_BADGES.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 space-y-10">
      {/* Bold Centered Headline */}
      <div className="mx-auto max-w-2xl text-center">
        <div className="inline-flex max-w-full items-center gap-2 overflow-hidden rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] text-accent-fg sm:h-7">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={AVAILABILITY_BADGES[badgeIndex]}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.16,
                ease: EDITORIAL_EASE,
              }}
              className="truncate"
            >
              {AVAILABILITY_BADGES[badgeIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
          Let&apos;s build something together<span className="text-accent">.</span>
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          Available for Full-Stack Software Developer roles worldwide — open to remote teams,
          hybrid roles, and international relocation.
        </p>
      </div>

      <SpotlightCard orbIcon={<Mail className="h-4 w-4" />} className="!p-5 sm:!p-8">
        {/* Ambient Dithered Halftone Backdrop */}
        <div
          aria-hidden="true"
          className="dither-backdrop pointer-events-none absolute inset-0 opacity-55 [mask-image:radial-gradient(ellipse_at_top_left,black_15%,transparent_75%)]"
        />

        <div className="relative z-10 grid grid-cols-1 gap-8 md:grid-cols-5">
          {/* Left Column: Direct Links & Resume */}
          <div className="flex min-w-0 flex-col justify-between space-y-6 md:col-span-2">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-wider text-accent-fg">
                Direct Channels
              </p>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                Let&apos;s build reliable software.
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                Reach out directly via email, LinkedIn, or send a message using the form — I reply
                within 24 hours.
              </p>
            </div>

            <div className="min-w-0 space-y-2.5">
              <Link
                href="/resume"
                className="group flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-accent-fg transition-all duration-150 hover:bg-emerald-500/20 active:scale-[0.98]"
              >
                <FileText className="h-4 w-4 shrink-0" />
                <span className="truncate">View &amp; Download PDF Resume</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>

              <div className="flex min-w-0 flex-wrap gap-2 sm:flex-nowrap">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-lg border border-border bg-background/90 px-2.5 py-2.5 text-xs text-ink transition-all duration-150 hover:border-zinc-400 active:scale-[0.98] dark:hover:border-zinc-700 sm:text-[12.5px]"
                >
                  <Mail className="h-3.5 w-3.5 shrink-0 text-accent" />
                  <span className="min-w-0 truncate">{PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label={copied ? "Email copied" : "Copy email address"}
                  className={`inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border px-3 py-2.5 font-mono text-xs transition-all duration-150 active:scale-[0.96] ${
                    copied
                      ? "border-emerald-500/40 bg-emerald-500/15 text-accent-fg"
                      : "border-border bg-background/90 text-ink-muted hover:border-zinc-400 hover:text-ink dark:hover:border-zinc-700"
                  }`}
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{copied ? "Copied" : "Copy"}</span>
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? `Copied ${PROFILE.email} to clipboard` : ""}
              </span>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background/90 px-4 py-2.5 text-sm text-ink transition-all duration-150 hover:border-zinc-400 active:scale-[0.98] dark:hover:border-zinc-700"
              >
                <LinkedInIcon className="h-4 w-4 text-accent" />
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Contact Form */}
          <form
            key={state.submissionId}
            action={formAction}
            className="min-w-0 space-y-4 md:col-span-3"
          >
            {/* Hidden Honeypot Field */}
            <input
              type="text"
              name="company_website"
              tabIndex={-1}
              autoComplete="off"
              className="hidden"
              aria-hidden="true"
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="name" className="block font-mono text-xs text-ink-muted">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  minLength={2}
                  maxLength={100}
                  defaultValue={state.values?.name ?? ""}
                  placeholder="Recruiter or Engineering Lead"
                  className="w-full rounded-lg border border-border bg-background/90 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:border-accent focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="email" className="block font-mono text-xs text-ink-muted">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  defaultValue={state.values?.email ?? ""}
                  placeholder="you@company.com"
                  className="w-full rounded-lg border border-border bg-background/90 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:border-accent focus:outline-hidden"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="message" className="block font-mono text-xs text-ink-muted">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                minLength={10}
                maxLength={4000}
                defaultValue={state.values?.message ?? ""}
                placeholder="Tell me about the role, team stack, or project..."
                className="w-full resize-none rounded-lg border border-border bg-background/90 px-3.5 py-2.5 text-sm text-ink placeholder:text-ink-subtle transition-colors focus:border-accent focus:outline-hidden"
              />
            </div>

            {state.status !== "idle" && (
              <motion.p
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                role="status"
                aria-live="polite"
                className={`flex items-center gap-2 text-xs ${
                  state.status === "success"
                    ? "text-emerald-600 dark:text-emerald-400"
                    : "text-rose-600 dark:text-rose-400"
                }`}
              >
                {state.status === "success" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                <span>{state.message}</span>
              </motion.p>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-zinc-950 transition-all duration-150 hover:opacity-90 active:scale-[0.97] disabled:opacity-50"
            >
              <Send className="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
              <span>{isPending ? "Sending..." : "Send Message"}</span>
            </button>
          </form>
        </div>
      </SpotlightCard>
    </section>
  );
}
