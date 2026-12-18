"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Eye,
  FolderGit2,
  Layers,
  X,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { GitHubIcon } from "@/components/portfolio/social-icons";
import { ARCHIVE_PROJECTS, PROFILE } from "@/data/portfolio";
import type { ArchiveCategory, ArchiveProject } from "@/types/portfolio";

const ARCHIVE_CATEGORIES: ArchiveCategory[] = ["All", "App & API", "Dashboards", "Web UI"];

interface ArchiveProjectsDrawerProps {
  open: boolean;
  initialProjectId?: string | null;
  onClose: () => void;
}

export function ArchiveProjectsDrawer({
  open,
  initialProjectId = null,
  onClose,
}: ArchiveProjectsDrawerProps) {
  const prefersReducedMotion = useReducedMotion();
  const onCloseRef = useRef(onClose);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const asideRef = useRef<HTMLElement>(null);

  const [activeCategory, setActiveCategory] = useState<ArchiveCategory>("All");
  const [focusedProject, setFocusedProject] = useState<ArchiveProject | null>(() =>
    initialProjectId
      ? ARCHIVE_PROJECTS.find((item) => item.id === initialProjectId) ?? null
      : null
  );

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    asideRef.current?.scrollTo({ top: 0 });
  }, [open]);

  function handleClose() {
    setFocusedProject(null);
    onCloseRef.current();
  }

  const categoryCounts = useMemo(() => {
    const counts: Record<ArchiveCategory, number> = {
      All: ARCHIVE_PROJECTS.length,
      "App & API": 0,
      Dashboards: 0,
      "Web UI": 0,
    };
    for (const item of ARCHIVE_PROJECTS) {
      counts[item.category] += 1;
    }
    return counts;
  }, []);

  const filteredProjects = useMemo(
    () =>
      activeCategory === "All"
        ? ARCHIVE_PROJECTS
        : ARCHIVE_PROJECTS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  const focusedIndex = focusedProject
    ? ARCHIVE_PROJECTS.findIndex((item) => item.id === focusedProject.id)
    : -1;
  const prevProject =
    focusedIndex >= 0
      ? ARCHIVE_PROJECTS[(focusedIndex - 1 + ARCHIVE_PROJECTS.length) % ARCHIVE_PROJECTS.length]
      : null;
  const nextProject =
    focusedIndex >= 0
      ? ARCHIVE_PROJECTS[(focusedIndex + 1) % ARCHIVE_PROJECTS.length]
      : null;

  useEffect(() => {
    if (!open) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus();
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setFocusedProject(null);
        onCloseRef.current();
      } else if (focusedProject && e.key === "ArrowLeft" && prevProject) {
        setFocusedProject(prevProject);
        asideRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      } else if (focusedProject && e.key === "ArrowRight" && nextProject) {
        setFocusedProject(nextProject);
        asideRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, focusedProject, prevProject, nextProject]);

  function openDetail(project: ArchiveProject) {
    setFocusedProject(project);
    asideRef.current?.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-drawer-title"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/55 backdrop-blur-xs dark:bg-black/75"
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
                : { type: "spring", duration: 0.36, bounce: 0 }
            }
            className="relative z-10 flex h-full w-full max-w-3xl flex-col overflow-y-auto border-l border-border bg-surface shadow-2xl"
          >
            {/* Sticky Top Bar */}
            <div className="sticky top-0 z-20 border-b border-border bg-surface/92 px-4 py-4 backdrop-blur-xl sm:px-7 sm:py-5">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent-fg">
                      <FolderGit2 className="h-3.5 w-3.5" />
                      <span>Archive · Earlier Web Builds</span>
                    </span>
                    <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-accent-fg">
                      {ARCHIVE_PROJECTS.length} Projects
                    </span>
                  </div>
                  <h2
                    id="archive-drawer-title"
                    className="mt-1.5 font-display text-xl font-bold tracking-tight text-ink sm:text-2xl"
                  >
                    {focusedProject ? focusedProject.title : "Project Archive & Past Work"}
                  </h2>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <a
                    href={`${PROFILE.github}?tab=repositories`}
                    target="_blank"
                    rel="noreferrer"
                    className="hidden items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg sm:inline-flex"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>All Repos</span>
                    <ArrowUpRight className="h-3 w-3" />
                  </a>
                  <button
                    ref={closeButtonRef}
                    type="button"
                    onClick={handleClose}
                    aria-label="Close project archive drawer"
                    className="rounded-lg border border-border bg-background p-2 text-ink-muted transition-colors hover:border-zinc-400 hover:text-ink dark:hover:border-zinc-700"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Filter Bar (Gallery mode) OR Breadcrumb Nav (Detail mode) */}
              {focusedProject ? (
                <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setFocusedProject(null);
                      asideRef.current?.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg active:scale-[0.97]"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    <span>All {ARCHIVE_PROJECTS.length} Archive Projects</span>
                  </button>

                  <span className="font-mono text-[11px] text-ink-subtle">
                    {String(focusedIndex + 1).padStart(2, "0")} /{" "}
                    {String(ARCHIVE_PROJECTS.length).padStart(2, "0")}
                  </span>
                </div>
              ) : (
                <div className="mt-3 space-y-3">
                  <p className="text-xs leading-relaxed text-ink-muted">
                    Frontend applications, admin dashboards, API clients, and responsive web
                    builds with live previews and source code.
                  </p>

                  <div className="inline-flex flex-wrap gap-1 rounded-xl border border-border bg-background p-1 sm:rounded-full">
                    {ARCHIVE_CATEGORIES.map((category) => {
                      const isActive = activeCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => setActiveCategory(category)}
                          className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1 text-[11px] font-medium transition-colors sm:rounded-full ${
                            isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="activeArchiveFilter"
                              transition={
                                prefersReducedMotion
                                  ? { duration: 0 }
                                  : { duration: 0.25, ease: EDITORIAL_EASE }
                              }
                              className="absolute inset-0 rounded-lg bg-surface-hover dark:bg-zinc-800 sm:rounded-full"
                            />
                          )}
                          <span className="relative z-10">{category}</span>
                          <span
                            className={`relative z-10 font-mono text-[10px] ${
                              isActive ? "text-accent-fg" : "text-ink-subtle"
                            }`}
                          >
                            {categoryCounts[category]}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Body Content */}
            <div className="flex-1 p-4 sm:p-7">
              <AnimatePresence mode="wait">
                {focusedProject ? (
                  <motion.div
                    key={focusedProject.id}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.22, ease: EDITORIAL_EASE }}
                    className="space-y-6"
                  >
                    {/* Crisp 16:9 Live Screenshot */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-border bg-[#09090b] shadow-lg">
                      <Image
                        src={focusedProject.image}
                        alt={`${focusedProject.title} interface screenshot`}
                        fill
                        quality={90}
                        sizes="(max-width: 768px) 100vw, 700px"
                        className="object-cover object-top"
                      />
                    </div>

                    {/* Metadata & Summary */}
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] text-accent-fg">
                          {focusedProject.category}
                        </span>
                        {focusedProject.badges.map((badge) => (
                          <span
                            key={badge}
                            className="rounded-full border border-border bg-background px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                          >
                            {badge}
                          </span>
                        ))}
                        <span className="font-mono text-[11px] text-ink-subtle">
                          · {focusedProject.date ? `${focusedProject.date} · ` : ""}
                          {focusedProject.context}
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                        {focusedProject.summary}
                      </p>

                      {focusedProject.tags && focusedProject.tags.length > 0 && (
                        <div className="space-y-2 pt-1">
                          <h3 className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-ink-subtle">
                            <Layers className="h-3.5 w-3.5 text-accent" />
                            <span>Key Capabilities &amp; Stack</span>
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {focusedProject.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-md border border-border bg-background px-2.5 py-1 font-mono text-xs text-ink"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Action CTAs */}
                    <div className="flex flex-wrap items-center gap-3 border-t border-border pt-5">
                      <a
                        href={focusedProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-opacity hover:opacity-90 active:scale-[0.97] dark:text-zinc-950"
                      >
                        <span>Open Live Demo</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                      {focusedProject.repoUrl && (
                        <a
                          href={focusedProject.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg active:scale-[0.97]"
                        >
                          <GitHubIcon className="h-4 w-4" />
                          <span>View Git Repository</span>
                        </a>
                      )}
                    </div>

                    {/* Prev / Next Navigation */}
                    {prevProject && nextProject && (
                      <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
                        <button
                          type="button"
                          onClick={() => openDetail(prevProject)}
                          className="inline-flex max-w-[46%] items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg active:scale-[0.97]"
                        >
                          <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">{prevProject.title}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openDetail(nextProject)}
                          className="inline-flex max-w-[46%] items-center gap-2 rounded-full border border-border bg-background px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg active:scale-[0.97]"
                        >
                          <span className="truncate">{nextProject.title}</span>
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                        </button>
                      </div>
                    )}
                  </motion.div>
                ) : (
                  <motion.div
                    key={`grid-${activeCategory}`}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
                    transition={{ duration: prefersReducedMotion ? 0 : 0.2, ease: EDITORIAL_EASE }}
                    className="grid gap-4 sm:grid-cols-2"
                  >
                    {filteredProjects.map((project) => {
                      const projectNumber =
                        ARCHIVE_PROJECTS.findIndex((p) => p.id === project.id) + 1;

                      return (
                        <article
                          key={project.id}
                          className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-background/85 transition-colors duration-200 hover:border-emerald-500/40"
                        >
                          {/* Clickable Screenshot Thumbnail -> Detail View */}
                          <button
                            type="button"
                            onClick={() => openDetail(project)}
                            aria-label={`Inspect ${project.title} details`}
                            className="relative aspect-[16/9] w-full overflow-hidden border-b border-border/70 bg-[#09090b] text-left focus-visible:outline-2 focus-visible:outline-accent"
                          >
                            <Image
                              src={project.image}
                              alt={`${project.title} preview`}
                              fill
                              quality={75}
                              sizes="(max-width: 640px) 100vw, 340px"
                              className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-black/25"
                            />
                            <div className="pointer-events-none absolute left-2.5 right-2.5 top-2.5 flex items-center justify-between gap-2">
                              <span className="rounded-full border border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[10px] text-emerald-300 backdrop-blur-md">
                                {String(projectNumber).padStart(2, "0")} ·{" "}
                                {project.badges.join(" / ")}
                              </span>
                              <span className="inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 font-mono text-[10px] text-zinc-200 opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                                <Eye className="h-3 w-3 text-emerald-300" />
                                <span>Inspect</span>
                              </span>
                            </div>
                          </button>

                          {/* Card Info + Instant Action Links */}
                          <div className="flex flex-1 flex-col justify-between p-4">
                            <div>
                              <p className="mb-1 font-mono text-[10px] uppercase tracking-wider text-accent-fg">
                                {project.date ? `${project.date} · ` : ""}
                                {project.context}
                              </p>
                              <button
                                type="button"
                                onClick={() => openDetail(project)}
                                className="text-left focus-visible:outline-2 focus-visible:outline-accent"
                              >
                                <h3 className="font-display text-base font-semibold leading-snug text-ink transition-colors group-hover:text-accent-fg">
                                  {project.title}
                                </h3>
                              </button>
                              <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                                {project.summary}
                              </p>
                            </div>

                            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3">
                              <div className="flex items-center gap-2">
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-3 py-1 text-[11px] font-semibold text-accent-fg transition-colors hover:bg-emerald-500/25"
                                >
                                  <span>Live Demo</span>
                                  <ArrowUpRight className="h-3 w-3" />
                                </a>
                                {project.repoUrl && (
                                  <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    aria-label={`${project.title} GitHub repository`}
                                    className="inline-flex items-center gap-1 rounded-full border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-ink-muted transition-colors hover:border-emerald-500/40 hover:text-ink"
                                  >
                                    <GitHubIcon className="h-3 w-3" />
                                    <span>Repo</span>
                                  </a>
                                )}
                              </div>

                              <button
                                type="button"
                                onClick={() => openDetail(project)}
                                className="font-mono text-[11px] text-ink-subtle transition-colors hover:text-accent-fg"
                              >
                                Details →
                              </button>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
