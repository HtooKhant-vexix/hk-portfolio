"use client";

import { motion, useMotionValueEvent } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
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
  const layoutRef = useRef<{
    scrollHeight: number;
    sections: Array<{ id: string; top: number }>;
  }>({ scrollHeight: 0, sections: [] });

  const syncActiveSection = useCallback((y: number) => {
    if (y < 180) {
      setActiveId((prev) => (prev !== "top" ? "top" : prev));
      return;
    }

    const { scrollHeight, sections } = layoutRef.current;
    if (scrollHeight > 0 && y + window.innerHeight >= scrollHeight - 40) {
      const lastId = RAIL_SECTIONS[RAIL_SECTIONS.length - 1].id;
      setActiveId((prev) => (prev !== lastId ? lastId : prev));
      return;
    }

    const probe = y + window.innerHeight * 0.4;
    let current = "top";
    for (const section of sections) {
      if (section.top <= probe) {
        current = section.id;
      }
    }
    setActiveId((prev) => (prev !== current ? current : prev));
  }, []);

  useEffect(() => {
    const measureLayout = () => {
      const y = window.scrollY;
      layoutRef.current = {
        scrollHeight: document.documentElement.scrollHeight,
        sections: RAIL_SECTIONS.flatMap((section) => {
          if (section.id === "top") return [];
          const el = document.getElementById(section.id);
          return el ? [{ id: section.id, top: el.getBoundingClientRect().top + y }] : [];
        }),
      };
    };

    const handleResize = () => {
      measureLayout();
      syncActiveSection(window.scrollY);
    };

    const raf = requestAnimationFrame(handleResize);
    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;
    ro?.observe(document.body);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("resize", handleResize);
    };
  }, [syncActiveSection]);

  useMotionValueEvent(scrollY, "change", syncActiveSection);

  return (
    <aside
      aria-label="Section quick navigation"
      className="fixed right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2 rounded-2xl border border-white/10 bg-[#09090b]/78 px-3 py-2.5 shadow-lg backdrop-blur-md xl:flex"
    >
      {RAIL_SECTIONS.map((section) => {
        const isActive = activeId === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => scrollTo(section.target)}
            aria-label={`Scroll to ${section.label}`}
            className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400"
          >
            <span
              className={`font-mono text-[10px] uppercase tracking-wider transition-all duration-200 ${
                isActive
                  ? "translate-x-0 text-emerald-300 opacity-100"
                  : "translate-x-1 text-zinc-400 opacity-0 group-hover:translate-x-0 group-hover:text-zinc-200 group-hover:opacity-100"
              }`}
            >
              {section.label}
            </span>

            <span className="relative flex h-3 w-3 items-center justify-center">
              {isActive && (
                <motion.span
                  layoutId="sectionRailActive"
                  transition={{ duration: 0.3, ease: EDITORIAL_EASE }}
                  className="absolute inset-0 rounded-full bg-emerald-500/25 ring-1 ring-emerald-400/70"
                />
              )}
              <span
                className={`relative rounded-full transition-all duration-200 ${
                  isActive
                    ? "h-1.5 w-1.5 bg-emerald-400"
                    : "h-1.5 w-1.5 bg-zinc-500/70 group-hover:bg-emerald-400"
                }`}
              />
            </span>
          </button>
        );
      })}
    </aside>
  );
}
