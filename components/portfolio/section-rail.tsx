"use client";

import { motion, useMotionValueEvent } from "motion/react";
import { useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { useLenisScroll } from "@/components/motion/smooth-scroll";

const RAIL_SECTIONS = [
  { id: "top", target: 0, label: "Intro" },
  { id: "skills", target: "#skills", label: "Stack" },
  { id: "projects", target: "#projects", label: "Projects" },
  { id: "experience", target: "#experience", label: "Experience" },
  { id: "education", target: "#education", label: "Education" },
  { id: "contact", target: "#contact", label: "Contact" },
] as const;

export function SectionRail() {
  const { scrollY, scrollTo } = useLenisScroll();
  const [activeId, setActiveId] = useState<string>("top");

  useMotionValueEvent(scrollY, "change", (y) => {
    if (y < 180) {
      if (activeId !== "top") setActiveId("top");
      return;
    }

    const probe = y + window.innerHeight * 0.4;
    let current = "top";
    for (const section of RAIL_SECTIONS) {
      if (section.id === "top") continue;
      const el = document.getElementById(section.id);
      if (el) {
        const top = el.getBoundingClientRect().top + y;
        if (top <= probe) {
          current = section.id;
        }
      }
    }
    if (current !== activeId) {
      setActiveId(current);
    }
  });

  return (
    <aside
      aria-label="Section quick navigation"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
    >
      {RAIL_SECTIONS.map((section) => {
        const isActive = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollTo(section.target)}
            aria-label={`Scroll to ${section.label}`}
            className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? "translate-x-0 text-accent-fg opacity-100"
                  : "translate-x-1 text-ink-subtle opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
              }`}
            >
              {section.label}
            </span>

            <span className="relative flex h-3 w-3 items-center justify-center">
              {isActive && (
                <motion.span
                  layoutId="sectionRailActive"
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="absolute inset-0 rounded-full bg-emerald-500/25 ring-1 ring-emerald-500/60"
                />
              )}
              <span
                className={`relative rounded-full transition-all duration-200 ${
                  isActive
                    ? "h-1.5 w-1.5 bg-accent"
                    : "h-1.5 w-1.5 bg-zinc-400/50 group-hover:bg-accent dark:bg-zinc-600"
                }`}
              />
            </span>
          </button>
        );
      })}
    </aside>
  );
}
