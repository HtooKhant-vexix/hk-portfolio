"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Layers, Lock, ShieldAlert, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { GitHubIcon } from "@/components/portfolio/social-icons";
import { ProjectPreview } from "@/components/portfolio/project-preview";
import type { Project } from "@/types/portfolio";

interface ProjectDrawerProps {
  project: Project | null;
  projects?: Project[];
  onSelectProject?: (project: Project) => void;
  onClose: () => void;
}

export function ProjectDrawer({
  project,
  projects = [],
  onSelectProject,
  onClose,
}: ProjectDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const onCloseRef = useRef(onClose);
  const onSelectRef = useRef(onSelectProject);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const asideRef = useRef<HTMLElement>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    onSelectRef.current = onSelectProject;
  }, [onSelectProject]);

  const currentIndex = project ? projects.findIndex((p) => p.id === project.id) : -1;
  const prevProject =
    currentIndex >= 0 && projects.length > 1
      ? projects[(currentIndex - 1 + projects.length) % projects.length]
      : null;
  const nextProject =
    currentIndex >= 0 && projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : null;

  const isOpen = Boolean(project);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onCloseRef.current();
      } else if (e.key === "ArrowLeft" && prevProject && onSelectRef.current) {
        onSelectRef.current(prevProject);
        asideRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      } else if (e.key === "ArrowRight" && nextProject && onSelectRef.current) {
        onSelectRef.current(nextProject);
        asideRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, prevProject, nextProject]);

  function switchProject(target: Project) {
    onSelectProject?.(target);
    asideRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {project && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/50 backdrop-blur-xs dark:bg-black/70"
          />

          <motion.aside
            ref={asideRef}
            data-lenis-prevent
            initial={prefersReducedMotion ? { opacity: 1 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", duration: 0.35, bounce: 0 }
            }
            className="relative z-10 flex h-full w-full max-w-2xl flex-col justify-between overflow-y-auto border-l border-border bg-surface p-4 shadow-2xl sm:p-8"
          >
            <div>
              <div className="sticky top-0 z-20 -mx-4 flex items-start justify-between gap-4 border-b border-border bg-surface/95 px-4 pt-1 pb-4 sm:static sm:mx-0 sm:bg-transparent sm:px-0 sm:pt-0 sm:pb-6">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent-fg">
                    {project.category}
                    {project.date && (
                      <span className="text-ink-subtle"> · {project.date}</span>
                    )}
                  </p>
                  <h2
                    id="project-drawer-title"
                    className="mt-1 text-xl font-bold tracking-tight text-ink sm:mt-1.5 sm:text-2xl"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted sm:mt-2 sm:text-sm">
                    {project.tagline}
                  </p>
                </div>

                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={onClose}
                  aria-label="Close case study drawer"
                  className="rounded-lg border border-border bg-background p-2 text-ink-muted transition-colors hover:border-zinc-400 hover:text-ink dark:hover:border-zinc-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-6 space-y-8">
                <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-[#09090b] shadow-lg">
                  <ProjectPreview
                    project={project}
                    sizes="(max-width: 768px) 100vw, 620px"
                  />
                </div>

                {project.metrics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {project.metrics.map((metric) => (
                      <span
                        key={metric}
                        className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-accent-fg"
                      >
                        {metric}
                      </span>
                    ))}
                  </div>
                )}

                <section className="space-y-2">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                    Overview
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">{project.overview}</p>
                </section>

                <section className="space-y-3">
                  <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-subtle">
                    <Layers className="h-3.5 w-3.5 text-accent" />
                    <span>Architecture & Implementation</span>
                  </h3>
                  <ul className="space-y-2.5">
                    {project.architecture.map((item) => (
                      <li
                        key={item}
                        className="rounded-lg border border-border bg-background/80 p-3.5 text-sm leading-relaxed text-ink-muted"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="space-y-2">
                  <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink-subtle">
                    <ShieldAlert className="h-3.5 w-3.5 text-accent" />
                    <span>Key Engineering Challenge</span>
                  </h3>
                  <p className="rounded-lg border border-border bg-background/80 p-4 text-sm leading-relaxed text-ink-muted">
                    {project.challenges}
                  </p>
                </section>

                <section className="space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
                    Technology Stack
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-ink"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </section>

                {project.repoUrl || project.liveUrl ? (
                  <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90 dark:text-zinc-950"
                      >
                        <span>Live Deployment</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                    {project.repoUrl && (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm text-ink transition-colors hover:border-zinc-400 dark:hover:border-zinc-700"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        <span>Source Repository</span>
                      </a>
                    )}
                  </div>
                ) : (
                  <div className="border-t border-border pt-6">
                    <div className="rounded-xl border border-border bg-background/80 p-4">
                      <div className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-accent-fg">
                        <Lock className="h-3.5 w-3.5" />
                        <span>Internal Source · No Public Live Demo</span>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                        {project.confidentialNote ??
                          "Proprietary company/client codebase — public GitHub repository and live demo are unavailable."}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {prevProject && nextProject && onSelectProject && (
              <div className="mt-8 flex items-center justify-between gap-3 border-t border-border pt-5">
                <button
                  type="button"
                  onClick={() => switchProject(prevProject)}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg active:scale-[0.97]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Previous</span>
                </button>

                <span className="font-mono text-xs text-ink-subtle">
                  {String(currentIndex + 1).padStart(2, "0")} /{" "}
                  {String(projects.length).padStart(2, "0")}
                </span>

                <button
                  type="button"
                  onClick={() => switchProject(nextProject)}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg active:scale-[0.97]"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
