"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight, FolderGit2, Layers, Lock } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo, useRef, useState } from "react";
import { EDITORIAL_EASE, FadeIn } from "@/components/motion/fade-in";
import { SpotlightCard } from "@/components/motion/spotlight-card";
const ProjectDrawer = dynamic(
  () => import("@/components/portfolio/project-drawer").then((m) => m.ProjectDrawer),
  { ssr: false }
);
import { ProjectPreview } from "@/components/portfolio/project-preview";
import { GitHubIcon } from "@/components/portfolio/social-icons";
import { ARCHIVE_PROJECTS, PROFILE, PROJECTS } from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types/portfolio";

const ArchiveProjectsDrawer = dynamic(
  () =>
    import("@/components/portfolio/archive-projects-drawer").then(
      (m) => m.ArchiveProjectsDrawer
    ),
  { ssr: false }
);

const ALL_CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Mobile & IoT",
  "Systems & C",
  "Web3 & Automation",
];

interface ProjectsSectionProps {
  onSelectProject?: (project: Project) => void;
  onOpenArchive?: () => void;
  hideFloatingPill?: boolean;
}

export function ProjectsSection({
  onSelectProject,
  onOpenArchive,
  hideFloatingPill = false,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [localSelectedProject, setLocalSelectedProject] = useState<Project | null>(null);
  const [localArchiveOpen, setLocalArchiveOpen] = useState(false);
  const [archiveDrawerMounted, setArchiveDrawerMounted] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [inProjectsZone, setInProjectsZone] = useState(false);
  const scrollIndexRef = useRef(0);
  const inZoneRef = useRef(false);

  const handleSelectProject = onSelectProject ?? setLocalSelectedProject;
  const handleOpenArchive =
    onOpenArchive ??
    (() => {
      setArchiveDrawerMounted(true);
      setLocalArchiveOpen(true);
    });

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      "Full-Stack": 0,
      "Mobile & IoT": 0,
      "Systems & C": 0,
      "Web3 & Automation": 0,
    };
    for (const p of PROJECTS) {
      counts[p.category] += 1;
    }
    return counts;
  }, []);

  const visibleCategories = useMemo(
    () =>
      ALL_CATEGORIES.filter(
        (cat) => cat === "All" || categoryCounts[cat] > 0
      ),
    [categoryCounts]
  );

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS.slice(0, 4)
      : PROJECTS.filter((project) => project.category === activeCategory);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.45"],
  });

  // Subtle internal preview parallax inside 16:9 overflow-hidden frames (keeps outer grid rows level)
  const previewParallaxY = useTransform(scrollYProgress, [0, 1], [-5, 5]);

  // Only update React state when crossing discrete project boundaries or zone edges (never per-frame)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextZone = latest > 0.02 && latest < 0.98;
    if (nextZone !== inZoneRef.current) {
      inZoneRef.current = nextZone;
      setInProjectsZone(nextZone);
    }

    const nextIdx = Math.min(
      Math.max(filteredProjects.length - 1, 0),
      Math.max(0, Math.floor(latest * filteredProjects.length))
    );
    if (nextIdx !== scrollIndexRef.current) {
      scrollIndexRef.current = nextIdx;
      setScrollIndex(nextIdx);
    }
  });

  const activeIndex =
    hoveredIndex !== null && hoveredIndex < filteredProjects.length ? hoveredIndex : scrollIndex;
  const activeProject = filteredProjects[activeIndex];
  const progressPercent =
    filteredProjects.length > 0 ? ((activeIndex + 1) / filteredProjects.length) * 100 : 0;

  return (
    <section ref={sectionRef} id="projects" className="scroll-mt-24 space-y-8">
      <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">Selected Work</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
            Featured Engineering Projects
          </h2>
        </div>

        <div className="flex flex-wrap gap-1 rounded-xl border border-border bg-surface p-1 shadow-xs sm:rounded-full">
          {visibleCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setHoveredIndex(null);
                  scrollIndexRef.current = 0;
                  setScrollIndex(0);
                }}
                className={`relative inline-flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-medium transition-colors active:scale-[0.97] sm:gap-1.5 sm:rounded-full sm:px-3 sm:py-1.5 sm:text-xs ${
                  isActive ? "text-ink" : "text-ink-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.3, ease: EDITORIAL_EASE }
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
      </FadeIn>

      <div className="grid grid-cols-1 gap-x-4 gap-y-6 pt-3 sm:gap-y-7 sm:pt-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project, idx) => {
            const counter = `${String(idx + 1).padStart(2, "0")}/${String(
              filteredProjects.length
            ).padStart(2, "0")}`;
            const isHeroSpan =
              (activeCategory === "All" && idx === 0) || filteredProjects.length === 1;

            return (
              <motion.div
                key={project.id}
                layout="position"
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{
                  layout: { type: "spring", stiffness: 320, damping: 30 },
                  duration: prefersReducedMotion ? 0 : 0.25,
                  ease: EDITORIAL_EASE,
                }}
                className={`h-full min-w-0 ${isHeroSpan ? "md:col-span-2" : ""}`}
              >
                <SpotlightCard
                  onClick={() => handleSelectProject(project)}
                  onHoverChange={(hovered) => setHoveredIndex(hovered ? idx : null)}
                  cursorLabel="View case study"
                  orbIcon={
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  }
                  className="flex cursor-pointer flex-col !p-0"
                >
                  <div className={isHeroSpan ? "grid h-full grid-cols-1 md:grid-cols-12 md:items-stretch" : "flex h-full flex-col"}>
                    <div className={isHeroSpan ? "flex flex-col justify-between md:col-span-6" : ""}>
                      {/* Card Top Strip (cleanly clear of top-right notch orb) */}
                      <div
                        className={`flex flex-wrap items-center gap-2 px-4 pt-3.5 pb-2 sm:px-5 sm:pt-4 sm:pb-2.5 ${
                          isHeroSpan ? "pr-24 md:pr-5" : "pr-24"
                        }`}
                      >
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-ink">
                          <span className="text-ink-subtle">{counter}</span>
                          <span className="text-border">·</span>
                          <span className="text-accent-fg">{project.category}</span>
                        </span>
                        {project.date && (
                          <span className="font-mono text-[10px] text-ink-subtle">{project.date}</span>
                        )}
                      </div>

                      {/* Inset 16:9 Visual Preview Frame */}
                      <div className={`px-2.5 sm:px-4 ${isHeroSpan ? "md:pb-4" : ""}`}>
                        <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090b] shadow-inner">
                          <motion.div
                            style={
                              prefersReducedMotion
                                ? undefined
                                : { y: previewParallaxY, scale: 1.06 }
                            }
                            className="relative h-full w-full will-change-transform"
                          >
                            <ProjectPreview
                              project={project}
                              interactiveHover
                              sizes={isHeroSpan ? "(max-width: 768px) 100vw, 520px" : "(max-width: 768px) 100vw, 460px"}
                            />
                          </motion.div>

                          {/* Bottom gradient legibility scrim */}
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/90 via-[#09090b]/15 to-transparent"
                          />

                          {/* Primary metric highlight anchored inside preview */}
                          {project.metrics[0] && (
                            <div className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 z-10 flex items-center justify-between gap-2 sm:bottom-2.5 sm:left-3 sm:right-3">
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-[#09090b]/80 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                                {project.metrics[0]}
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card Details Body */}
                    <div
                      className={`flex flex-1 flex-col justify-between p-4 pt-3.5 sm:p-5 sm:pt-4 ${
                        isHeroSpan ? "md:col-span-6 md:pt-5 md:pr-20" : ""
                      }`}
                    >
                      <div>
                        <h3
                          className={`font-display font-semibold leading-snug tracking-tight text-ink ${
                            isHeroSpan ? "text-lg sm:text-xl" : "text-base sm:text-lg"
                          }`}
                        >
                          <span className="editorial-underline inline pb-0.5">{project.title}</span>
                        </h3>
                        <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted sm:mt-2">
                          {project.tagline}
                        </p>
                        {isHeroSpan && project.metrics.length > 1 && (
                          <div className="mt-3 hidden flex-wrap gap-1.5 md:flex">
                            {project.metrics.slice(1).map((metric) => (
                              <span
                                key={metric}
                                className="rounded-full border border-emerald-500/20 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-accent-fg"
                              >
                                {metric}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3 sm:mt-5 sm:pt-3.5">
                        <div className="flex flex-wrap gap-1.5">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-border/80 bg-background/70 px-2 py-0.5 font-mono text-[11px] text-ink-muted transition-colors group-hover:border-emerald-500/35"
                            >
                              {tech}
                            </span>
                          ))}
                          {project.stack.length > 4 && (
                            <span className="rounded-md border border-border/80 bg-background/50 px-2 py-0.5 font-mono text-[11px] text-ink-subtle">
                              +{project.stack.length - 4}
                            </span>
                          )}
                        </div>

                        {project.access === "internal" && (
                          <span
                            title="Internal company repository & private production deployment"
                            className="inline-flex items-center gap-1 font-mono text-[10px] text-ink-subtle"
                          >
                            <Lock className="h-3 w-3 text-accent/80" />
                            <span>Internal Source</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        {/* Dedicated Explore Archive Drawer Card (wide bento banner at bottom of All view) */}
        {activeCategory === "All" && (
          <motion.div
            key="projects-archive-cta"
            layout="position"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            transition={{
              layout: { type: "spring", stiffness: 320, damping: 30 },
              duration: prefersReducedMotion ? 0 : 0.25,
              ease: EDITORIAL_EASE,
            }}
            className="h-full min-w-0 md:col-span-2"
          >
            <SpotlightCard
              orbIcon={<FolderGit2 className="h-4 w-4" />}
              className="flex flex-col !p-0"
            >
              <div className="grid h-full grid-cols-1 md:grid-cols-12 md:items-center">
                {/* Card Body & Drawer CTA */}
                <div className="flex flex-1 flex-col justify-between p-4 sm:p-6 md:col-span-7">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 pb-3 pr-20 md:pr-0">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-ink">
                        <span className="text-ink-subtle">Archive</span>
                        <span className="text-border">·</span>
                        <span className="text-accent-fg">
                          {String(ARCHIVE_PROJECTS.length).padStart(2, "0")} Builds
                        </span>
                      </span>
                      <span className="font-mono text-[10px] text-ink-subtle">2023 — 2026</span>
                    </div>

                    <button
                      type="button"
                      onClick={handleOpenArchive}
                      className="text-left focus-visible:outline-2 focus-visible:outline-accent"
                    >
                      <h3 className="font-display text-lg font-semibold leading-snug tracking-tight text-ink sm:text-xl">
                        <span className="editorial-underline inline pb-0.5">
                          More Projects &amp; Past Builds
                        </span>
                      </h3>
                    </button>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      Corporate IT platforms, POS systems, NFT &amp; analytics dashboards, and
                      earlier web builds in an interactive archive drawer.
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2.5 border-t border-border/60 pt-4">
                    <button
                      type="button"
                      onClick={handleOpenArchive}
                      className="group/btn inline-flex items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-xs font-semibold text-zinc-950 shadow-sm transition-all duration-150 hover:opacity-90 active:scale-[0.97]"
                    >
                      <Layers className="h-3.5 w-3.5" />
                      <span>Explore Project Archive</span>
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                    </button>

                    <a
                      href={`${PROFILE.github}?tab=repositories`}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3.5 py-2 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg active:scale-[0.97]"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  </div>
                </div>

                {/* Matching 16:9 Collage Frame Preview -> Opens Archive Drawer */}
                <div className="px-3 pb-3 md:col-span-5 md:py-4 md:pr-20 md:pl-0">
                  <button
                    type="button"
                    onClick={handleOpenArchive}
                    aria-label="Open project archive drawer"
                    className="relative block aspect-[16/9] w-full overflow-hidden rounded-xl border border-white/10 bg-[#09090b] p-2 text-left shadow-inner focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <motion.div
                      style={
                        prefersReducedMotion
                          ? undefined
                          : { y: previewParallaxY, scale: 1.06 }
                      }
                      className="grid h-full w-full grid-cols-2 grid-rows-2 gap-1.5 will-change-transform"
                    >
                      {ARCHIVE_PROJECTS.slice(0, 4).map((item) => (
                        <div
                          key={item.id}
                          className="relative overflow-hidden rounded-lg border border-white/10 bg-zinc-900"
                        >
                          <Image
                            src={item.image}
                            alt={item.title}
                            fill
                            quality={75}
                            sizes="(max-width: 768px) 45vw, 220px"
                            className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.05]"
                          />
                        </div>
                      ))}
                    </motion.div>

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#09090b]/92 via-[#09090b]/20 to-transparent"
                    />

                    <div className="pointer-events-none absolute bottom-2 left-2.5 right-2.5 z-10 flex items-center justify-between gap-2 sm:bottom-2.5 sm:left-3 sm:right-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-[#09090b]/85 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                        {ARCHIVE_PROJECTS.length} Live Demos &amp; Git Repos
                      </span>
                    </div>
                  </button>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        )}
        </AnimatePresence>
      </div>

      {/* Floating Bottom Project Progress Pill */}
      <AnimatePresence>
        {inProjectsZone && !hideFloatingPill && activeProject && !prefersReducedMotion && (
          <motion.button
            type="button"
            onClick={() => handleSelectProject(activeProject)}
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            whileHover={{ y: -2, scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            aria-label={`Open ${activeProject.title} case study`}
            className="fixed bottom-6 left-1/2 z-30 hidden -translate-x-1/2 overflow-hidden rounded-full border border-border bg-surface/92 px-4 py-2 text-xs shadow-[0_14px_38px_-10px_rgba(0,0,0,0.22)] backdrop-blur-md transition-colors hover:border-emerald-500/40 dark:border-zinc-700/80 dark:shadow-[0_14px_38px_-10px_rgba(0,0,0,0.8)] sm:flex sm:items-center sm:gap-2.5"
          >
            <span className="font-mono text-accent-fg tabular-nums">
              {String(activeIndex + 1).padStart(2, "0")}/
              {String(filteredProjects.length).padStart(2, "0")}
            </span>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={activeProject.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                className="max-w-64 truncate font-medium text-ink"
              >
                {activeProject.title}
              </motion.span>
            </AnimatePresence>
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
            <motion.span
              aria-hidden="true"
              animate={{ scaleX: progressPercent / 100 }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-accent"
            />
          </motion.button>
        )}
      </AnimatePresence>

      {!onSelectProject && (
        <ProjectDrawer
          project={localSelectedProject}
          projects={PROJECTS}
          onSelectProject={setLocalSelectedProject}
          onClose={() => setLocalSelectedProject(null)}
        />
      )}

      {!onOpenArchive && archiveDrawerMounted && (
        <ArchiveProjectsDrawer
          open={localArchiveOpen}
          onClose={() => setLocalArchiveOpen(false)}
        />
      )}
    </section>
  );
}
