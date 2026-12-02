"use client";

import { MotionConfig } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { AmbientBackground } from "@/components/motion/ambient-background";
import { BackToTop } from "@/components/motion/back-to-top";
import { FadeIn } from "@/components/motion/fade-in";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { ScrollQuote } from "@/components/motion/scroll-quote";
import { BentoGrid } from "@/components/portfolio/bento-grid";
import { CommandMenu } from "@/components/portfolio/command-menu";
import { ContactSection } from "@/components/portfolio/contact-section";
import { Navbar } from "@/components/portfolio/navbar";
import { ProjectDrawer } from "@/components/portfolio/project-drawer";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { GitHubIcon, LinkedInIcon } from "@/components/portfolio/social-icons";
import { CERTIFICATIONS, EXPERIENCE, PROFILE } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

function BangkokClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Bangkok",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-xs text-ink-subtle">
      Bangkok {time ? `${time} ICT` : "ICT"}
    </span>
  );
}

export default function HomePage() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);
  const handleCloseDrawer = useCallback(() => setDrawerProject(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <AmbientBackground />
      <ScrollProgress />
      <Navbar onOpenCommandMenu={() => setCommandOpen(true)} />

      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onSelectProject={(project) => setDrawerProject(project)}
        onNavigate={handleCloseDrawer}
      />

      <ProjectDrawer project={drawerProject} onClose={handleCloseDrawer} />
      <BackToTop hidden={commandOpen || Boolean(drawerProject)} />

      <main className="mx-auto max-w-5xl space-y-24 px-6 py-14 md:py-20">
        {/* Hero */}
        <section className="space-y-6 pt-2">
          <FadeIn immediate>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-xs text-accent-fg backdrop-blur-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span>{PROFILE.availability}</span>
            </div>
          </FadeIn>

          <FadeIn immediate delay={0.06}>
            <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl md:text-6xl">
              {PROFILE.name}
              <span className="text-accent">.</span>
            </h1>
            <p className="mt-3 font-mono text-base text-accent-fg sm:text-lg">
              {PROFILE.role}
            </p>
          </FadeIn>

          <FadeIn immediate delay={0.12}>
            <p className="max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {PROFILE.summary}
            </p>
          </FadeIn>

          <FadeIn immediate delay={0.18} className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="group inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:opacity-90 active:scale-[0.97] dark:text-zinc-950"
            >
              <span>Explore Case Studies</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-ink shadow-xs transition-all duration-150 hover:border-zinc-400 active:scale-[0.97] dark:hover:border-zinc-700"
            >
              <GitHubIcon className="h-4 w-4 transition-transform duration-200 ease-out group-hover:scale-105" />
              <span>GitHub</span>
            </a>
            <span className="inline-flex items-center gap-1.5 px-2 font-mono text-xs text-ink-subtle">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {PROFILE.location}
            </span>
          </FadeIn>
        </section>

        {/* Animated Engineering Bento Grid */}
        <BentoGrid onOpenCommandMenu={() => setCommandOpen(true)} />

        {/* Scroll-Scrubbed Editorial Pull Quote */}
        <ScrollQuote
          quote="Resilient software doesn't panic when networks drop or traffic spikes — it stays predictable, fast, and verifiable."
          attribution="Engineering Principle · Local-First & Systems Discipline"
        />

        {/* Projects */}
        <ProjectsSection
          onSelectProject={setDrawerProject}
          hideFloatingPill={commandOpen || Boolean(drawerProject)}
        />

        {/* Experience & Education */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">Background</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              Experience & Education
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {EXPERIENCE.map((item, idx) => (
              <FadeIn
                key={`${item.organization}-${item.role}`}
                delay={idx * 0.06}
                className="group rounded-xl border border-border bg-surface/90 p-6 shadow-xs backdrop-blur-xs transition-all duration-200 hover:border-zinc-300 dark:hover:border-zinc-700"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-base font-semibold text-ink">
                      <span className="editorial-underline inline pb-0.5">{item.role}</span>
                    </h3>
                    <p className="mt-0.5 text-sm text-accent-fg">{item.organization}</p>
                  </div>
                  <span className="font-mono text-xs text-ink-subtle">
                    {item.period} · {item.location}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="leading-relaxed">
                      • {highlight}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.12} className="pt-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              Certifications
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-border bg-surface/80 px-4 py-3.5 backdrop-blur-xs transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
                >
                  <p className="text-sm font-medium text-ink">{cert.title}</p>
                  <p className="mt-0.5 font-mono text-xs text-accent-fg">{cert.issuer}</p>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* Contact */}
        <ContactSection />

        {/* Footer */}
        <footer className="flex flex-col justify-between gap-4 border-t border-border/80 pt-8 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-ink">{PROFILE.name}</span>
            <span>·</span>
            <BangkokClock />
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/resume"
              className="group inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}
