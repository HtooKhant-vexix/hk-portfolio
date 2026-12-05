"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Command, Menu, X } from "lucide-react";
import Link from "next/link";
import { type MouseEvent, useEffect, useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { useLenisScroll } from "@/components/motion/smooth-scroll";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  ready?: boolean;
  onOpenCommandMenu: () => void;
}

const NAV_LINKS = [
  { href: "#skills", id: "skills", label: "Stack" },
  { href: "#projects", id: "projects", label: "Projects" },
  { href: "#experience", id: "experience", label: "Experience" },
  { href: "#education", id: "education", label: "Education" },
  { href: "#contact", id: "contact", label: "Contact" },
];

export function Navbar({ ready = true, onOpenCommandMenu }: NavbarProps) {
  const prefersReducedMotion = useReducedMotion();
  const { scrollTo } = useLenisScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMobileOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  function handleSectionNav(e: MouseEvent<HTMLAnchorElement>, target: string | number) {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(target);
  }

  useEffect(() => {
    function handleScroll() {
      const y = window.scrollY;
      setScrolled(y > 24);

      if (y < 140) {
        setActiveId(null);
        return;
      }

      const probe = y + window.innerHeight * 0.35;
      let current: string | null = null;
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.getBoundingClientRect().top + y;
          if (top <= probe) {
            current = link.id;
          }
        }
      }
      setActiveId(current);
    }

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={false}
      animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 }}
      transition={
        prefersReducedMotion
          ? { duration: 0.01 }
          : { duration: 0.5, ease: EDITORIAL_EASE, delay: ready ? 0.08 : 0 }
      }
      className="sticky top-0 z-40 px-4 pt-4 will-change-transform"
    >
      <div
        className={`mx-auto flex h-13 max-w-5xl items-center justify-between rounded-full border px-4 transition-all duration-300 ${
          scrolled
            ? "border-border bg-surface/85 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.18)] backdrop-blur-xl dark:border-zinc-800/90 dark:shadow-[0_14px_40px_-12px_rgba(0,0,0,0.75)]"
            : "border-border/80 bg-surface/70 shadow-xs backdrop-blur-md dark:bg-background/75"
        }`}
      >
        <a
          href="#"
          onClick={(e) => handleSectionNav(e, 0)}
          className="flex items-center gap-2 rounded-full pl-1 pr-2 font-mono text-xs font-semibold tracking-tight text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          <span>{PROFILE.name.toLowerCase().replace(/\s+/g, ".")}</span>
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionNav(e, link.href)}
                aria-current={isActive ? "location" : undefined}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent ${
                  isActive ? "font-medium text-accent-fg" : "text-ink-muted hover:text-ink"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={
                      prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.35, ease: EDITORIAL_EASE }
                    }
                    className="absolute inset-0 rounded-full border border-emerald-500/25 bg-emerald-500/10"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <Link
            href="/resume"
            className="group hidden items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-accent-fg sm:inline-flex"
          >
            <span>Resume</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenCommandMenu();
            }}
            aria-label="Open command menu"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 font-mono text-xs text-ink-muted transition-all duration-150 hover:border-zinc-400 hover:text-ink active:scale-[0.97] dark:hover:border-zinc-700"
          >
            <Command className="h-3.5 w-3.5 text-accent" />
            <span className="hidden sm:inline">Command</span>
            <kbd className="hidden rounded bg-surface-hover px-1.5 py-0.5 text-[10px] text-ink-subtle sm:inline">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/80 text-ink-muted transition-colors hover:border-zinc-400 hover:text-ink dark:hover:border-zinc-700 md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          aria-label="Mobile navigation"
          className="mx-auto mt-2 max-w-5xl rounded-2xl border border-border bg-surface/95 px-5 py-4 shadow-xl backdrop-blur-xl md:hidden"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleSectionNav(e, link.href)}
                aria-current={activeId === link.id ? "location" : undefined}
                className={`text-sm transition-colors ${
                  activeId === link.id
                    ? "font-medium text-accent-fg"
                    : "text-ink-muted hover:text-accent"
                }`}
              >
                {link.label}
              </a>
            ))}
            <Link
              href="/resume"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-1 text-sm text-ink-muted transition-colors hover:text-accent"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </nav>
      )}
    </motion.header>
  );
}
