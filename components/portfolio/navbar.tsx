"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  Code2,
  Command,
  FileText,
  FolderGit2,
  GraduationCap,
  Mail,
  Menu,
  X,
} from "lucide-react";
import Link from "next/link";
import { type MouseEvent, useEffect, useState } from "react";
import { EDITORIAL_EASE } from "@/components/motion/fade-in";
import { useLenisScroll } from "@/components/motion/smooth-scroll";
import { GitHubIcon, LinkedInIcon } from "@/components/portfolio/social-icons";
import { ThemeToggle } from "@/components/portfolio/theme-toggle";
import { PROFILE } from "@/data/portfolio";

interface NavbarProps {
  ready?: boolean;
  onOpenCommandMenu: () => void;
}

const NAV_LINKS = [
  { href: "#skills", id: "skills", label: "Stack", icon: Code2 },
  { href: "#projects", id: "projects", label: "Projects", icon: FolderGit2 },
  { href: "#experience", id: "experience", label: "Experience", icon: Briefcase },
  { href: "#education", id: "education", label: "Education", icon: GraduationCap },
  { href: "#contact", id: "contact", label: "Contact", icon: Mail },
] as const;

export function Navbar({ onOpenCommandMenu }: NavbarProps) {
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
    let sectionOffsets: Array<{ id: string; top: number }> = [];
    let scrollHeight = 0;

    const measureLayout = () => {
      const y = window.scrollY;
      scrollHeight = document.documentElement.scrollHeight;
      sectionOffsets = NAV_LINKS.flatMap((link) => {
        const el = document.getElementById(link.id);
        return el ? [{ id: link.id, top: el.getBoundingClientRect().top + y }] : [];
      });
    };

    function handleScroll() {
      const y = window.scrollY;
      const nextScrolled = y > 24;
      setScrolled((prev) => (prev !== nextScrolled ? nextScrolled : prev));

      if (y < 140) {
        setActiveId((prev) => (prev !== null ? null : prev));
        return;
      }

      if (scrollHeight > 0 && y + window.innerHeight >= scrollHeight - 40) {
        const lastId = NAV_LINKS[NAV_LINKS.length - 1].id;
        setActiveId((prev) => (prev !== lastId ? lastId : prev));
        return;
      }

      const probe = y + window.innerHeight * 0.35;
      let current: string | null = null;
      for (const section of sectionOffsets) {
        if (section.top <= probe) {
          current = section.id;
        }
      }
      setActiveId((prev) => (prev !== current ? current : prev));
    }

    const handleResize = () => {
      measureLayout();
      handleScroll();
    };

    const raf = requestAnimationFrame(handleResize);

    const ro =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(handleResize)
        : null;
    ro?.observe(document.body);

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      ro?.disconnect();
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const activeLink = NAV_LINKS.find((link) => link.id === activeId);

  return (
    <>
      {/* Tap-outside dimmed backdrop for mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-30 bg-black/45 backdrop-blur-xs md:hidden"
          />
        )}
      </AnimatePresence>

      <header
        data-hero-reveal=""
        className="sticky top-0 z-40 px-4 pt-3 sm:pt-4"
      >
        <div
          className={`mx-auto flex h-13 max-w-5xl items-center justify-between gap-2 rounded-full border px-3.5 transition-[background-color,border-color,box-shadow] duration-300 sm:px-4 ${
            scrolled || mobileOpen
              ? "border-border bg-surface/94 shadow-[0_14px_40px_-14px_rgba(0,0,0,0.18)] backdrop-blur-md dark:border-zinc-800/90 dark:shadow-[0_14px_40px_-12px_rgba(0,0,0,0.75)]"
              : "border-border/80 bg-surface/80 shadow-xs backdrop-blur-sm dark:bg-background/80"
          }`}
        >
          <a
            href="#"
            onClick={(e) => handleSectionNav(e, 0)}
            className="flex min-w-0 items-center gap-2 rounded-full pl-1 pr-2 font-mono text-xs font-semibold tracking-tight text-ink transition-colors hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent sm:text-sm"
          >
            <span className="relative flex h-2 w-2 shrink-0">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            <span className="truncate">{PROFILE.name.toLowerCase().replace(/\s+/g, ".")}</span>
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

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Compact mobile active-section hint pill when scrolled (fixed width prevents CLS) */}
            <span
              aria-hidden={!activeLink || mobileOpen}
              className={`hidden w-[78px] justify-center truncate rounded-full border px-2 py-1 font-mono text-[10px] transition-opacity duration-200 min-[390px]:inline-flex md:hidden ${
                activeLink && !mobileOpen
                  ? "border-emerald-500/25 bg-emerald-500/10 text-accent-fg opacity-100"
                  : "pointer-events-none border-transparent bg-transparent text-transparent opacity-0"
              }`}
            >
              {activeLink?.label ?? "Intro"}
            </span>

            <Link
              href="/resume"
              className="group hidden items-center gap-1 rounded-full px-3 py-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-accent-fg md:inline-flex"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>

            <ThemeToggle />

            {/* Desktop Command button (hidden on mobile bar to eliminate clutter; available inside Mobile Menu) */}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCommandMenu();
              }}
              aria-label="Open command menu"
              className="hidden items-center gap-2 rounded-full border border-border bg-background/80 px-3 py-1.5 font-mono text-xs text-ink-muted transition-all duration-150 hover:border-zinc-400 hover:text-ink active:scale-[0.97] dark:hover:border-zinc-700 md:inline-flex"
            >
              <Command className="h-3.5 w-3.5 text-accent" />
              <span>Command</span>
              <kbd className="rounded bg-surface-hover px-1.5 py-0.5 text-[10px] text-ink-subtle">
                ⌘K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileOpen}
              className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-[11px] font-medium transition-all duration-150 active:scale-[0.96] md:hidden ${
                mobileOpen
                  ? "border-emerald-500/45 bg-emerald-500/15 text-accent-fg"
                  : "border-border bg-background/85 text-ink hover:border-zinc-400 dark:hover:border-zinc-700"
              }`}
            >
              <span>{mobileOpen ? "Close" : "Menu"}</span>
              {mobileOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
            </button>
          </div>
        </div>

        {/* Floating Animated Mobile Navigation Sheet (absolute overlay so page content never shifts) */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              data-lenis-prevent
              aria-label="Mobile navigation"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: -10, scale: 0.98 }}
              animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8, scale: 0.98 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.24,
                ease: EDITORIAL_EASE,
              }}
              className="absolute inset-x-4 top-full z-50 mx-auto mt-2.5 max-h-[calc(100dvh-5.5rem)] max-w-5xl overflow-y-auto rounded-3xl border border-border bg-surface/95 p-3 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.45)] backdrop-blur-xl dark:border-zinc-800/90 dark:bg-[#0b100e]/95 md:hidden"
            >
              <div className="mb-2 flex items-center justify-between px-2.5 pt-1">
                <span className="font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                  Jump to section
                </span>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-accent-fg">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>Navigation</span>
                </span>
              </div>

              <div className="space-y-1">
                {NAV_LINKS.map((link, idx) => {
                  const isActive = activeId === link.id;
                  const Icon = link.icon;
                  return (
                    <a
                      key={link.href}
                      href={link.href}
                      onClick={(e) => handleSectionNav(e, link.href)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex min-h-[46px] items-center justify-between rounded-2xl border px-3.5 py-2.5 transition-all duration-150 active:scale-[0.99] ${
                        isActive
                          ? "border-emerald-500/35 bg-emerald-500/10 text-ink"
                          : "border-transparent bg-transparent text-ink-muted hover:border-border/70 hover:bg-background/60 hover:text-ink"
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={`font-mono text-[10px] ${
                            isActive ? "text-accent-fg" : "text-ink-subtle"
                          }`}
                        >
                          0{idx + 1}
                        </span>
                        <Icon
                          className={`h-4 w-4 ${
                            isActive ? "text-accent" : "text-ink-subtle"
                          }`}
                        />
                        <span className="text-sm font-medium">{link.label}</span>
                      </span>

                      {isActive ? (
                        <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-accent-fg">
                          Active
                        </span>
                      ) : (
                        <ArrowUpRight className="h-3.5 w-3.5 text-ink-subtle" />
                      )}
                    </a>
                  );
                })}
              </div>

              {/* Quick Actions Grid */}
              <div className="mt-3 grid grid-cols-2 gap-2 border-t border-border/70 pt-3">
                <Link
                  href="/resume"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-emerald-500/35 bg-emerald-500/12 px-3 py-2 text-xs font-semibold text-accent-fg transition-colors hover:bg-emerald-500/20 active:scale-[0.97]"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Resume</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenCommandMenu();
                  }}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-2xl border border-border bg-background/85 px-3 py-2 text-xs font-medium text-ink transition-colors hover:border-emerald-500/40 hover:text-accent-fg active:scale-[0.97]"
                >
                  <Command className="h-3.5 w-3.5 text-accent" />
                  <span>Quick Search</span>
                </button>
              </div>

              {/* Compact Footer Bar inside Menu */}
              <div className="mt-2.5 flex items-center justify-between px-2 pb-0.5 pt-1 text-[11px] text-ink-subtle">
                <span className="truncate font-mono">Bangkok · Worldwide Remote</span>
                <div className="flex shrink-0 items-center gap-3">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/80 text-ink-muted hover:text-ink"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn profile"
                    className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-background/80 text-ink-muted hover:text-ink"
                  >
                    <LinkedInIcon className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
