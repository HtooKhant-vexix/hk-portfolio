"use client";

import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { ProjectDrawer } from "@/components/portfolio/project-drawer";
import { PROJECTS } from "@/data/portfolio";
import type { Project, ProjectCategory } from "@/types/portfolio";

const CATEGORIES: ProjectCategory[] = ["All", "Full-Stack", "Systems & C", "Web3 & Automation"];

interface ProjectsSectionProps {
  onSelectProject?: (project: Project) => void;
}

export function ProjectsSection({ onSelectProject }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [localSelectedProject, setLocalSelectedProject] = useState<Project | null>(null);

  const handleSelectProject = onSelectProject ?? setLocalSelectedProject;

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section id="projects" className="scroll-mt-24 space-y-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-wider text-accent">Selected Work</p>
          <h2 className="mt-1 text-2xl font-semibold tracking-tight text-zinc-100">
            Featured Engineering Projects
          </h2>
        </div>

        <div className="flex flex-wrap gap-1 rounded-lg border border-border bg-surface p-1">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  isActive ? "text-zinc-100" : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeProjectFilter"
                    transition={{ type: "spring", duration: 0.35, bounce: 0.15 }}
                    className="absolute inset-0 rounded-md bg-zinc-800"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <motion.div layout className="grid gap-4 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {filteredProjects.map((project) => (
            <SpotlightCard
              key={project.id}
              onClick={() => handleSelectProject(project)}
              className="cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-accent">{project.category}</span>
                  <span className="inline-flex items-center gap-1 text-xs text-zinc-400 transition-colors group-hover:text-zinc-100">
                    Case Study
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-semibold text-zinc-100">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">{project.tagline}</p>
              </div>

              <div className="mt-6 flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded border border-border bg-background/80 px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </SpotlightCard>
          ))}
        </AnimatePresence>
      </motion.div>

      {!onSelectProject && (
        <ProjectDrawer
          project={localSelectedProject}
          onClose={() => setLocalSelectedProject(null)}
        />
      )}
    </section>
  );
}
