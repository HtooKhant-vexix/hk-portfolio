"use client";

import { motion } from "motion/react";
import { CheckCircle2, FileText, Mail, Send } from "lucide-react";
import Link from "next/link";
import { useActionState } from "react";
import { type ContactFormState, sendContactMessage } from "@/app/actions/contact";
import { FadeIn } from "@/components/motion/fade-in";
import { LinkedInIcon } from "@/components/portfolio/social-icons";
import { PROFILE } from "@/data/portfolio";

const INITIAL_STATE: ContactFormState = {
  status: "idle",
  message: "",
  submissionId: 0,
};

export function ContactSection() {
  const [state, formAction, isPending] = useActionState(sendContactMessage, INITIAL_STATE);

  return (
    <section id="contact" className="scroll-mt-24">
      <FadeIn className="grid gap-8 rounded-xl border border-border bg-surface p-8 md:grid-cols-5">
        {/* Left Column: Direct Links & Resume */}
        <div className="flex flex-col justify-between space-y-6 md:col-span-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">Contact</p>
            <h2 className="mt-1 text-2xl font-semibold text-zinc-100">
              Let&apos;s build reliable software.
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">
              Available for Frontend and Full-Stack Engineering interviews in Bangkok or remote
              technical collaborations.
            </p>
          </div>

          <div className="space-y-2.5">
            <Link
              href="/resume"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-medium text-emerald-300 transition-colors hover:bg-emerald-500/20"
            >
              <FileText className="h-4 w-4" />
              <span>View &amp; Download PDF Resume</span>
            </Link>

            <a
              href={`mailto:${PROFILE.email}`}
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-zinc-200 transition-colors hover:border-zinc-700"
            >
              <Mail className="h-4 w-4 text-accent" />
              <span>{PROFILE.email}</span>
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-border bg-background px-4 py-2.5 text-sm text-zinc-200 transition-colors hover:border-zinc-700"
            >
              <LinkedInIcon className="h-4 w-4 text-accent" />
              <span>LinkedIn Profile</span>
            </a>
          </div>
        </div>

        {/* Right Column: Interactive Contact Form */}
        <form key={state.submissionId} action={formAction} className="space-y-4 md:col-span-3">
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
              <label htmlFor="name" className="block font-mono text-xs text-zinc-400">
                Name
              </label>
              <input
                id="name"
                name="name"
                type="text"
                required
                minLength={2}
                maxLength={100}
                defaultValue={state.values?.name ?? ""}
                placeholder="Recruiter or Engineering Lead"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-accent focus:outline-hidden"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="email" className="block font-mono text-xs text-zinc-400">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                defaultValue={state.values?.email ?? ""}
                placeholder="you@company.com"
                className="w-full rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-accent focus:outline-hidden"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="message" className="block font-mono text-xs text-zinc-400">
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
              className="w-full resize-none rounded-lg border border-border bg-background px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-accent focus:outline-hidden"
            />
          </div>

          {state.status !== "idle" && (
            <motion.p
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              role="status"
              aria-live="polite"
              className={`flex items-center gap-2 text-xs ${
                state.status === "success" ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {state.status === "success" && <CheckCircle2 className="h-4 w-4 shrink-0" />}
              <span>{state.message}</span>
            </motion.p>
          )}

          <button
            type="submit"
            disabled={isPending}
            className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-zinc-950 transition-opacity hover:opacity-90 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            <span>{isPending ? "Sending..." : "Send Message"}</span>
          </button>
        </form>
      </FadeIn>
    </section>
  );
}
