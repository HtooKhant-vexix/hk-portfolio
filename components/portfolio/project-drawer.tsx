"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Layers, ShieldAlert, X } from "lucide-react";
import { useEffect, useRef } from "react";
import { GitHubIcon } from "@/components/portfolio/social-icons";
import type { Project } from "@/types/portfolio";

interface ProjectDrawerProps {
  project: Project | null;
  onClose: () => void;
}

export function ProjectDrawer({ project, onClose }: ProjectDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const onCloseRef = useRef(onClose);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!project) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        onCloseRef.current();
      }
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previouslyFocused?.focus();
    };
  }, [project]);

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
            className="fixed inset-0 bg-black/70 backdrop-blur-xs"
          />

          <motion.aside
            initial={prefersReducedMotion ? { opacity: 1 } : { x: "100%" }}
            animate={prefersReducedMotion ? { opacity: 1 } : { x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { type: "spring", duration: 0.35, bounce: 0 }
            }
            className="relative z-10 flex h-full w-full max-w-2xl flex-col overflow-y-auto border-l border-border bg-surface p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-6">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  {project.category}
                </p>
                <h2
                  id="project-drawer-title"
                  className="mt-1.5 text-2xl font-bold tracking-tight text-zinc-100"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study drawer"
                className="rounded-lg border border-border bg-background p-2 text-zinc-400 transition-colors hover:border-zinc-700 hover:text-zinc-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 space-y-8">
              {project.metrics.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {project.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 font-mono text-xs text-emerald-300"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              )}

              <section className="space-y-2">
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Overview
                </h3>
                <p className="text-sm leading-relaxed text-zinc-300">{project.overview}</p>
              </section>

              <section className="space-y-3">
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <Layers className="h-3.5 w-3.5 text-accent" />
                  <span>Architecture & Implementation</span>
                </h3>
                <ul className="space-y-2.5">
                  {project.architecture.map((item) => (
                    <li
                      key={item}
                      className="rounded-lg border border-border bg-background/60 p-3.5 text-sm leading-relaxed text-zinc-300"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </section>

              <section className="space-y-2">
                <h3 className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-zinc-400">
                  <ShieldAlert className="h-3.5 w-3.5 text-accent" />
                  <span>Key Engineering Challenge</span>
                </h3>
                <p className="rounded-lg border border-border bg-background/60 p-4 text-sm leading-relaxed text-zinc-300">
                  {project.challenges}
                </p>
              </section>

              <section className="space-y-3">
                <h3 className="font-mono text-xs uppercase tracking-wider text-zinc-400">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-zinc-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </section>

              {(project.repoUrl || project.liveUrl) && (
                <div className="flex flex-wrap gap-3 border-t border-border pt-6">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-4 py-2 text-sm font-medium text-zinc-950 transition-opacity hover:opacity-90"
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
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm text-zinc-200 transition-colors hover:border-zinc-700"
                    >
                      <GitHubIcon className="h-4 w-4" />
                      <span>Source Repository</span>
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
