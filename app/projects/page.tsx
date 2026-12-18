"use client";

import { ArrowLeft, ArrowUpRight, Layers, Lock } from "lucide-react";
import { MotionConfig } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { AmbientBackground } from "@/components/motion/ambient-background";
import { SmoothScrollProvider, useLenisScroll } from "@/components/motion/smooth-scroll";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { ProjectPreview } from "@/components/portfolio/project-preview";
import { GitHubIcon } from "@/components/portfolio/social-icons";
import { ARCHIVE_PROJECTS, PROFILE, PROJECTS } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

const ProjectDrawer = dynamic(
  () => import("@/components/portfolio/project-drawer").then((m) => m.ProjectDrawer),
  { ssr: false }
);

function ProjectsArchiveContent() {
  const { setScrollPaused } = useLenisScroll();
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [drawerMounted, setDrawerMounted] = useState(false);

  useEffect(() => {
    setScrollPaused(Boolean(selectedProject));
  }, [selectedProject, setScrollPaused]);

  function openProject(project: Project) {
    setDrawerMounted(true);
    setSelectedProject(project);
  }

  return (
    <MotionConfig reducedMotion="user">
      <AmbientBackground />

      {drawerMounted && (
        <ProjectDrawer
          project={selectedProject}
          projects={PROJECTS}
          onSelectProject={setSelectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}

      <div className="relative z-10 min-h-screen px-4 py-8 sm:px-6 md:py-14">
        <div className="mx-auto max-w-5xl space-y-12">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border/80 pb-6">
            <div>
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 font-mono text-xs text-ink-muted transition-colors hover:text-accent-fg"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Portfolio</span>
              </Link>
              <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                Project Archive<span className="text-accent">.</span>
              </h1>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                Flagship production case studies alongside earlier client web platforms, dashboards,
                and open-source builds.
              </p>
            </div>

            <a
              href={`${PROFILE.github}?tab=repositories`}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-4 py-2 text-xs font-semibold text-accent-fg transition-colors hover:bg-emerald-500/20"
            >
              <GitHubIcon className="h-4 w-4" />
              <span>Browse GitHub Repositories</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {/* Flagship Case Studies */}
          <section className="space-y-6">
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Flagship Production Systems
            </p>
            <div className="grid gap-x-4 gap-y-7 pt-2 md:grid-cols-2 lg:grid-cols-3">
              {PROJECTS.map((project, idx) => (
                <SpotlightCard
                  key={project.id}
                  onClick={() => openProject(project)}
                  cursorLabel="View case study"
                  orbIcon={<ArrowUpRight className="h-4 w-4" />}
                  sideNotches={false}
                  className="flex cursor-pointer flex-col !p-0"
                >
                  <div className="flex flex-wrap items-center gap-2 px-4 pt-3.5 pb-2 pr-24">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-ink">
                      <span className="text-ink-subtle">0{idx + 1}</span>
                      <span className="text-border">·</span>
                      <span className="text-accent-fg">{project.category}</span>
                    </span>
                    {project.date && (
                      <span className="font-mono text-[10px] text-ink-subtle">{project.date}</span>
                    )}
                  </div>

                  <div className="relative mx-3 aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-[#09090b]">
                    <ProjectPreview
                      project={project}
                      interactiveHover
                      sizes="(max-width: 768px) 100vw, 340px"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-4 pt-3.5">
                    <div>
                      <h2 className="font-display text-base font-semibold leading-snug text-ink">
                        {project.title}
                      </h2>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                        {project.tagline}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.slice(0, 3).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-border/80 bg-background/70 px-2 py-0.5 font-mono text-[10px] text-ink-muted"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      {project.access === "internal" && (
                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-subtle">
                          <Lock className="h-3 w-3 text-accent/80" />
                          <span>Internal</span>
                        </span>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>

          {/* Past Client & Workshop Builds */}
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-accent" />
              <p className="font-mono text-xs uppercase tracking-wider text-accent">
                Earlier Web &amp; Frontend Builds ({ARCHIVE_PROJECTS.length})
              </p>
            </div>

            <div className="grid gap-x-4 gap-y-7 pt-2 md:grid-cols-2">
              {ARCHIVE_PROJECTS.map((item) => (
                <SpotlightCard
                  key={item.id}
                  orbIcon={<ArrowUpRight className="h-4 w-4" />}
                  sideNotches={false}
                  className="flex flex-col !p-0"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden rounded-t-[20px] border-b border-border/70 bg-[#09090b]">
                    <Image
                      src={item.image}
                      alt={`${item.title} preview`}
                      fill
                      quality={75}
                      sizes="(max-width: 768px) 100vw, 480px"
                      className="object-cover object-top"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-wide text-accent-fg">
                        {item.badges.join(" / ")} · {item.date ? `${item.date} · ` : ""}
                        {item.context}
                      </p>
                      <h3 className="mt-1.5 font-display text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.summary}</p>
                    </div>

                    <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-border/60 pt-3">
                      <a
                        href={item.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-accent px-3.5 py-1.5 text-xs font-semibold text-white transition-opacity hover:opacity-90 dark:text-zinc-950"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg"
                        >
                          <GitHubIcon className="h-3.5 w-3.5" />
                          <span>Git Repo</span>
                        </a>
                      )}
                    </div>
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </section>
        </div>
      </div>
    </MotionConfig>
  );
}

export default function ProjectsArchivePage() {
  return (
    <SmoothScrollProvider>
      <ProjectsArchiveContent />
    </SmoothScrollProvider>
  );
}
