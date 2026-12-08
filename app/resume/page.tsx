import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { PrintButton } from "@/components/portfolio/print-button";
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Resume",
  description: `Printable resume for ${PROFILE.name} — ${PROFILE.role}.`,
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-background py-10 print:bg-white print:py-0">
      {/* Top Action Bar (hidden when printing) */}
      <div className="mx-auto mb-6 flex max-w-3xl items-center justify-between px-6 print:hidden">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-ink-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Portfolio</span>
        </Link>

        <PrintButton />
      </div>

      {/* A4 Resume Sheet */}
      <article className="mx-auto max-w-3xl rounded-xl border border-border bg-white p-8 text-zinc-900 shadow-xl sm:p-12 print:max-w-none print:rounded-none print:border-none print:p-0 print:shadow-none">
        {/* Header */}
        <header className="border-b border-zinc-200 pb-5">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-950">{PROFILE.name}</h1>
          <p className="mt-1 text-base font-medium text-emerald-700">{PROFILE.role}</p>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-zinc-600">
            <span>{PROFILE.location}</span>
            <span>•</span>
            <span>{PROFILE.email}</span>
            <span>•</span>
            <span>{PROFILE.github.replace("https://", "")}</span>
            <span>•</span>
            <span>{PROFILE.linkedin.replace("https://", "")}</span>
          </div>
        </header>

        {/* Summary */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">Summary</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-zinc-700">{PROFILE.summary}</p>
        </section>

        {/* Technical Skills */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Technical Skills
          </h2>
          <div className="mt-2 space-y-1.5 text-sm">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="flex flex-col sm:flex-row sm:gap-2">
                <span className="min-w-36 font-semibold text-zinc-900">{group.category}:</span>
                <span className="text-zinc-700">{group.items.join(", ")}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Key Engineering Projects */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Key Engineering Projects
          </h2>
          <div className="mt-2.5 space-y-4">
            {PROJECTS.slice(0, 3).map((project) => (
              <div key={project.id}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-zinc-950">
                    {project.title}
                    {project.date && (
                      <span className="ml-2 font-mono text-[11px] font-normal text-zinc-500">
                        ({project.date})
                      </span>
                    )}
                  </h3>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {project.stack.join(" · ")}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-zinc-700">{project.overview}</p>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-zinc-700">
                  {project.architecture.slice(0, 2).map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Work Experience */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Work Experience
          </h2>
          <div className="mt-2.5 space-y-3.5">
            {EXPERIENCE.map((item) => (
              <div key={`${item.organization}-${item.role}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-sm font-semibold text-zinc-950">{item.role}</span>
                    <span className="text-sm text-zinc-700"> — {item.organization}</span>
                  </div>
                  <span className="text-xs text-zinc-500">
                    {item.period} | {item.location}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-zinc-700">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Education
          </h2>
          <div className="mt-2.5 space-y-3">
            {EDUCATION.map((item) => (
              <div key={`${item.institution}-${item.program}`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <span className="text-sm font-semibold text-zinc-950">{item.program}</span>
                    <span className="text-sm text-zinc-700"> — {item.institution}</span>
                  </div>
                  <span className="text-xs text-zinc-500">
                    {item.period} | {item.location}
                  </span>
                </div>
                <ul className="mt-1 list-disc space-y-0.5 pl-4 text-xs text-zinc-700">
                  {item.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications */}
        <section className="mt-5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-zinc-500">
            Certifications
          </h2>
          <div className="mt-2 grid gap-x-6 gap-y-1.5 text-xs sm:grid-cols-2">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.title}>
                <span className="font-semibold text-zinc-900">{cert.title}</span>
                <span className="text-zinc-600"> — {cert.issuer}</span>
              </div>
            ))}
          </div>
        </section>
      </article>
    </div>
  );
}
