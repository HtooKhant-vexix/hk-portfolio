"use client";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { type CSSProperties, useMemo, useRef, useState } from "react";
import { EDITORIAL_EASE, FadeIn } from "@/components/motion/fade-in";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { ProjectDrawer } from "@/components/portfolio/project-drawer";
import { ProjectPreview } from "@/components/portfolio/project-preview";
import { PROJECTS } from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types/portfolio";

const CATEGORIES: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Mobile & IoT",
  "Systems & C",
  "Web3 & Automation",
];

interface ProjectsSectionProps {
  onSelectProject?: (project: Project) => void;
  hideFloatingPill?: boolean;
}

export function ProjectsSection({
  onSelectProject,
  hideFloatingPill = false,
}: ProjectsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [localSelectedProject, setLocalSelectedProject] = useState<Project | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [inProjectsZone, setInProjectsZone] = useState(false);
  const scrollIndexRef = useRef(0);
  const inZoneRef = useRef(false);

  const handleSelectProject = onSelectProject ?? setLocalSelectedProject;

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

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.75", "end 0.45"],
  });

  // Alternating desktop column parallax for subtle depth between left/right cards
  const leftColumnParallax = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const rightColumnParallax = useTransform(scrollYProgress, [0, 1], [-18, 18]);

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
          {CATEGORIES.map((category) => {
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

      <div className="grid gap-x-4 gap-y-6 pt-3 sm:gap-y-7 sm:pt-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project, idx) => {
            const counter = `${String(idx + 1).padStart(2, "0")}/${String(
              filteredProjects.length
            ).padStart(2, "0")}`;
            const parallaxOffset = idx % 2 === 0 ? leftColumnParallax : rightColumnParallax;

            return (
              <motion.div
                key={project.id}
                style={
                  prefersReducedMotion
                    ? undefined
                    : ({ "--parallax-y": parallaxOffset } as unknown as CSSProperties)
                }
                className="h-full will-change-transform md:[transform:translateY(var(--parallax-y))]"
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
                  {/* Card Top Strip (cleanly clear of top-right notch orb) */}
                  <div className="flex items-center justify-between gap-2 px-4 pt-3.5 pb-2 pr-24 sm:px-5 sm:pt-4 sm:pb-2.5">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-ink">
                      <span className="text-ink-subtle">{counter}</span>
                      <span className="text-border">·</span>
                      <span className="text-accent-fg">{project.category}</span>
                    </span>
                  </div>

                  {/* Inset 16:9 Visual Preview Frame */}
                  <div className="relative mx-2.5 aspect-[16/9] overflow-hidden rounded-xl border border-white/10 bg-[#09090b] shadow-inner sm:mx-4">
                    <ProjectPreview
                      project={project}
                      interactiveHover
                      sizes="(max-width: 768px) 100vw, 460px"
                    />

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

                  {/* Card Details Body */}
                  <div className="flex flex-1 flex-col justify-between p-4 pt-3.5 sm:p-5 sm:pt-4">
                    <div>
                      <h3 className="font-display text-base font-semibold leading-snug tracking-tight text-ink sm:text-lg">
                        <span className="editorial-underline inline pb-0.5">{project.title}</span>
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-ink-muted sm:mt-2">
                        {project.tagline}
                      </p>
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
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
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
            transition={{ duration: 0.35, ease: EDITORIAL_EASE }}
            aria-label={`Open ${activeProject.title} case study`}
            className="fixed bottom-6 left-1/2 z-30 hidden -translate-x-1/2 overflow-hidden rounded-full border border-border bg-surface/85 px-4 py-2 text-xs shadow-[0_14px_38px_-10px_rgba(0,0,0,0.22)] backdrop-blur-xl transition-colors hover:border-emerald-500/40 dark:border-zinc-700/80 dark:shadow-[0_14px_38px_-10px_rgba(0,0,0,0.8)] sm:flex sm:items-center sm:gap-2.5"
          >
            <span className="font-mono text-accent-fg">
              {String(activeIndex + 1).padStart(2, "0")}/
              {String(filteredProjects.length).padStart(2, "0")}
            </span>
            <span className="max-w-64 truncate font-medium text-ink">
              {activeProject.title}
            </span>
            <ArrowUpRight className="h-3.5 w-3.5 text-ink-muted" />
            <motion.span
              aria-hidden="true"
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
              className="absolute bottom-0 left-0 h-[2px] bg-accent"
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
    </section>
  );
}
