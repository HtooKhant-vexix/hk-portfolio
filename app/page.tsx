"use client";

import { MotionConfig } from "motion/react";
import { ArrowUpRight, MapPin } from "lucide-react";
import { useCallback, useState } from "react";
import { FadeIn } from "@/components/motion/fade-in";
import { CommandMenu } from "@/components/portfolio/command-menu";
import { ContactSection } from "@/components/portfolio/contact-section";
import { Navbar } from "@/components/portfolio/navbar";
import { ProjectDrawer } from "@/components/portfolio/project-drawer";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { GitHubIcon } from "@/components/portfolio/social-icons";
import { EXPERIENCE, PROFILE, SKILL_GROUPS } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

export default function HomePage() {
  const [commandOpen, setCommandOpen] = useState(false);
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);
  const handleCloseDrawer = useCallback(() => setDrawerProject(null), []);

  return (
    <MotionConfig reducedMotion="user">
      <Navbar onOpenCommandMenu={() => setCommandOpen(true)} />

      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onSelectProject={(project) => setDrawerProject(project)}
        onNavigate={handleCloseDrawer}
      />

      <ProjectDrawer project={drawerProject} onClose={handleCloseDrawer} />

      <main className="mx-auto max-w-5xl space-y-24 px-6 py-16 md:py-24">
        {/* Hero */}
        <section className="space-y-6">
          <FadeIn>
            <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300">
              <span className="h-2 w-2 rounded-full bg-accent" />
              <span>{PROFILE.availability}</span>
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
              {PROFILE.name}
            </h1>
            <p className="mt-2 font-mono text-base text-accent sm:text-lg">{PROFILE.role}</p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="max-w-2xl text-base leading-relaxed text-zinc-400">{PROFILE.summary}</p>
          </FadeIn>

          <FadeIn delay={0.15} className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2.5 text-sm font-medium text-zinc-950 transition-opacity hover:opacity-90"
            >
              <span>Explore Case Studies</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-surface px-4 py-2.5 text-sm text-zinc-200 transition-colors hover:border-zinc-700"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
            <span className="inline-flex items-center gap-1.5 px-2 font-mono text-xs text-zinc-500">
              <MapPin className="h-3.5 w-3.5 text-accent" />
              {PROFILE.location}
            </span>
          </FadeIn>
        </section>

        {/* Projects */}
        <ProjectsSection onSelectProject={setDrawerProject} />

        {/* Categorized Skills */}
        <section id="skills" className="scroll-mt-24 space-y-8">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">Capabilities</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-100">
              Technical Stack
            </h2>
          </FadeIn>

          <div className="grid gap-4 sm:grid-cols-3">
            {SKILL_GROUPS.map((group, idx) => (
              <FadeIn
                key={group.category}
                delay={idx * 0.05}
                className="rounded-xl border border-border bg-surface p-5"
              >
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  {group.category}
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-zinc-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Experience & Education */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">Background</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-100">
              Experience & Education
            </h2>
          </FadeIn>

          <div className="space-y-4">
            {EXPERIENCE.map((item, idx) => (
              <FadeIn
                key={`${item.organization}-${item.role}`}
                delay={idx * 0.05}
                className="rounded-xl border border-border bg-surface p-6"
              >
                <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100">{item.role}</h3>
                    <p className="text-sm text-accent">{item.organization}</p>
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    {item.period} · {item.location}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm text-zinc-400">
                  {item.highlights.map((highlight) => (
                    <li key={highlight} className="leading-relaxed">
                      • {highlight}
                    </li>
                  ))}
                </ul>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* Contact */}
        <ContactSection />
      </main>
    </MotionConfig>
  );
}
