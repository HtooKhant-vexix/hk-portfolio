"use client";

import { motion, MotionConfig, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, Award, Briefcase, GraduationCap, MapPin, Terminal } from "lucide-react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AmbientBackground } from "@/components/motion/ambient-background";
import { BackToTop } from "@/components/motion/back-to-top";
import { FadeIn } from "@/components/motion/fade-in";
import { IntroOverlay } from "@/components/motion/intro-overlay";
import { KineticStrip } from "@/components/motion/kinetic-strip";
import { ScrollProgress } from "@/components/motion/scroll-progress";
import { ScrollQuote } from "@/components/motion/scroll-quote";
import { SmoothScrollProvider, useLenisScroll } from "@/components/motion/smooth-scroll";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { HeroParallax } from "@/components/portfolio/hero-parallax";
import { Navbar } from "@/components/portfolio/navbar";
import { SectionRail } from "@/components/portfolio/section-rail";
import { GitHubIcon, LinkedInIcon } from "@/components/portfolio/social-icons";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

// Code-split below-the-fold sections while preserving full SSR HTML (zero CLS, faster Hero hydration)
const BentoGrid = dynamic(
  () => import("@/components/portfolio/bento-grid").then((m) => m.BentoGrid),
  { ssr: true }
);
const ProjectsSection = dynamic(
  () => import("@/components/portfolio/projects-section").then((m) => m.ProjectsSection),
  { ssr: true }
);
const ContactSection = dynamic(
  () => import("@/components/portfolio/contact-section").then((m) => m.ContactSection),
  { ssr: true }
);

// Lazy-load heavy overlay modals & cmdk dependency on demand
const CommandMenu = dynamic(
  () => import("@/components/portfolio/command-menu").then((m) => m.CommandMenu),
  { ssr: false }
);
const ProjectDrawer = dynamic(
  () => import("@/components/portfolio/project-drawer").then((m) => m.ProjectDrawer),
  { ssr: false }
);
const ArchiveProjectsDrawer = dynamic(
  () =>
    import("@/components/portfolio/archive-projects-drawer").then(
      (m) => m.ArchiveProjectsDrawer
    ),
  { ssr: false }
);

function BangkokClock() {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const formatter = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Bangkok",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    });

    const update = () => setTime(formatter.format(new Date()));
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="font-mono text-xs text-ink-subtle tabular-nums">
      Bangkok {time ? `${time} ICT` : "--:-- ICT"}
    </span>
  );
}

function PortfolioContent() {
  const prefersReducedMotion = useReducedMotion();
  const { scrollY, scrollTo, setScrollPaused } = useLenisScroll();
  const [introActive, setIntroActive] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [commandMounted, setCommandMounted] = useState(false);
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);
  const [drawerMounted, setDrawerMounted] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archiveMounted, setArchiveMounted] = useState(false);
  const experienceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (window as Window & { __INTRO_HYDRATED__?: boolean }).__INTRO_HYDRATED__ = true;
  }, []);

  useEffect(() => {
    if (!introActive) {
      document.documentElement.classList.remove("intro-timeout");
    }
  }, [introActive]);

  useEffect(() => {
    setScrollPaused(commandOpen || Boolean(drawerProject) || archiveOpen);
  }, [commandOpen, drawerProject, archiveOpen, setScrollPaused]);

  // Guaranteed Hero arrival reveal even if IntroOverlay rAF is throttled on background tabs
  useEffect(() => {
    if (!introActive) return;
    const guard = window.setTimeout(() => setIntroActive(false), 1800);
    return () => window.clearTimeout(guard);
  }, [introActive]);

  // Idle-prefetch interactive modal/drawer chunks after load so first click has minimal INP
  useEffect(() => {
    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };
    const prefetchModals = () => {
      void import("@/components/portfolio/command-menu");
      void import("@/components/portfolio/project-drawer");
      void import("@/components/portfolio/archive-projects-drawer");
    };

    if (typeof win.requestIdleCallback === "function") {
      const id = win.requestIdleCallback(prefetchModals, { timeout: 2000 });
      return () => win.cancelIdleCallback?.(id);
    }
    const timer = window.setTimeout(prefetchModals, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // Global Cmd/Ctrl+K shortcut triggers lazy-loaded CommandMenu chunk on demand
  useEffect(() => {
    function handleCommandShortcut(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandMounted(true);
        setCommandOpen((prev) => !prev);
      }
    }
    window.addEventListener("keydown", handleCommandShortcut);
    return () => window.removeEventListener("keydown", handleCommandShortcut);
  }, []);

  const handleOpenCommandMenu = useCallback(() => {
    setCommandMounted(true);
    setCommandOpen(true);
  }, []);

  const handleSelectProject = useCallback((project: Project) => {
    setDrawerMounted(true);
    setDrawerProject(project);
  }, []);

  const handleOpenArchive = useCallback(() => {
    setArchiveMounted(true);
    setArchiveOpen(true);
  }, []);

  const handleFinishIntro = useCallback(() => setIntroActive(false), []);
  const handleCloseDrawer = useCallback(() => setDrawerProject(null), []);
  const handleCloseArchive = useCallback(() => setArchiveOpen(false), []);

  // Lenis scroll-out parallax on Hero
  const heroParallaxY = useTransform(scrollY, [0, 480], [0, -48]);
  const heroParallaxOpacity = useTransform(scrollY, [0, 520], [1, 0.28]);
  const heroScrollCueOpacity = useTransform(scrollY, [0, 140], [1, 0]);

  // Experience timeline vertical scroll rail
  const { scrollYProgress: expProgress } = useScroll({
    target: experienceRef,
    offset: ["start 0.75", "end 0.65"],
  });
  const expRailScaleY = useSpring(expProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-semibold focus:text-white focus:shadow-lg dark:focus:text-zinc-950"
      >
        Skip to main content
      </a>
      <IntroOverlay active={introActive} onFinish={handleFinishIntro} />
      <AmbientBackground />
      <ScrollProgress />
      <Navbar ready={!introActive} onOpenCommandMenu={handleOpenCommandMenu} />
      <SectionRail />

      {commandMounted && (
        <CommandMenu
          open={commandOpen}
          onOpenChange={setCommandOpen}
          onSelectProject={handleSelectProject}
          onOpenArchive={handleOpenArchive}
          onNavigate={() => {
            handleCloseDrawer();
            handleCloseArchive();
          }}
        />
      )}

      {drawerMounted && (
        <ProjectDrawer
          project={drawerProject}
          projects={PROJECTS}
          onSelectProject={handleSelectProject}
          onClose={handleCloseDrawer}
        />
      )}

      {archiveMounted && (
        <ArchiveProjectsDrawer open={archiveOpen} onClose={handleCloseArchive} />
      )}
      <BackToTop hidden={commandOpen || Boolean(drawerProject) || archiveOpen} />

      <main
        id="main-content"
        className="relative z-10 mx-auto max-w-5xl space-y-20 overflow-x-clip px-4 py-12 sm:px-6 md:space-y-24 md:py-20"
      >
        {/* Hero with multi-plane Lenis scroll parallax */}
        <section className="grid grid-cols-1 items-center gap-10 pt-2 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : { y: heroParallaxY, opacity: heroParallaxOpacity }
            }
            className="min-w-0 space-y-6 will-change-transform"
          >
            <FadeIn immediate ready={!introActive} delay={0.06} yOffset={16}>
              <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-accent-fg sm:rounded-full sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>{PROFILE.availability}</span>
              </div>
            </FadeIn>

            <FadeIn immediate ready={!introActive} delay={0.12} yOffset={22}>
              <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl md:text-6xl">
                {PROFILE.name}
                <span className="text-accent">.</span>
              </h1>
              <p className="mt-3 font-mono text-base text-accent-fg sm:text-lg">
                {PROFILE.role}
              </p>
            </FadeIn>

            <FadeIn immediate ready={!introActive} delay={0.18} yOffset={20}>
              <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {PROFILE.summary}
              </p>
            </FadeIn>

            <FadeIn immediate ready={!introActive} delay={0.24} yOffset={18} className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo("#projects");
                }}
                className="group inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-sm transition-all duration-150 hover:opacity-90 active:scale-[0.97] dark:text-zinc-950"
              >
                <span>Explore Case Studies</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-ink shadow-xs transition-all duration-150 hover:border-zinc-400 active:scale-[0.97] dark:hover:border-zinc-700"
              >
                <GitHubIcon className="h-4 w-4 transition-transform duration-200 ease-out group-hover:scale-105" />
                <span>GitHub</span>
              </a>
              <span className="inline-flex items-center gap-1.5 px-2 font-mono text-xs text-ink-subtle">
                <MapPin className="h-3.5 w-3.5 text-accent" />
                {PROFILE.location}
              </span>
            </FadeIn>

            <FadeIn immediate ready={!introActive} delay={0.28} yOffset={14}>
              <motion.div
                style={{ opacity: prefersReducedMotion ? 1 : heroScrollCueOpacity }}
                className="pt-2"
              >
                <button
                  type="button"
                  onClick={() => scrollTo("#skills")}
                  className="group inline-flex items-center gap-2 font-mono text-xs text-ink-subtle transition-colors hover:text-accent-fg"
                >
                  <ArrowDown className="h-3.5 w-3.5 text-accent transition-transform duration-200 group-hover:translate-y-0.5" />
                  <span>Scroll to explore stack &amp; parallax</span>
                </button>
              </motion.div>
            </FadeIn>
          </motion.div>

          <HeroParallax ready={!introActive} />
        </section>

        {/* Scroll-Scrubbed Horizontal Parallax Typography Strip */}
        <KineticStrip />

        {/* Animated Engineering Bento Grid */}
        <BentoGrid onOpenCommandMenu={handleOpenCommandMenu} />

        {/* Scroll-Scrubbed Editorial Pull Quote */}
        <ScrollQuote
          quote="Resilient software doesn't panic when networks drop or traffic spikes — it stays predictable, fast, and verifiable."
          attribution="Engineering Principle · Local-First & Systems Discipline"
        />

        {/* Projects with desktop Lenis column parallax */}
        <ProjectsSection
          onSelectProject={handleSelectProject}
          onOpenArchive={handleOpenArchive}
          hideFloatingPill={commandOpen || Boolean(drawerProject) || archiveOpen}
        />

        {/* Work Experience with Scroll-Scrubbed Timeline Rail */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">Career</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              Work Experience
            </h2>
          </FadeIn>

          <div ref={experienceRef} className="relative pl-6 sm:pl-8">
            {/* Base vertical timeline track */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-4 w-px bg-border sm:left-3"
            />
            {/* Scroll-scrubbed emerald progress line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: prefersReducedMotion ? 1 : expRailScaleY }}
              className="absolute bottom-2 left-2 top-4 w-[2px] -translate-x-[0.5px] origin-top bg-accent shadow-[0_0_8px_rgba(16,185,129,0.5)] sm:left-3"
            />

            <div className="space-y-7 pt-3">
              {EXPERIENCE.map((item, idx) => (
                <FadeIn
                  key={`${item.organization}-${item.role}`}
                  delay={idx * 0.05}
                  className="relative"
                >
                  {/* Timeline node */}
                  <motion.span
                    aria-hidden="true"
                    initial={prefersReducedMotion ? { scale: 1, opacity: 1 } : { scale: 0.55, opacity: 0.35 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, amount: "some", margin: "0px 0px -60px 0px" }}
                    transition={{ type: "spring", stiffness: 360, damping: 24, delay: idx * 0.04 }}
                    className="absolute -left-[22px] top-8 z-20 flex h-3 w-3 items-center justify-center rounded-full border border-emerald-500/50 bg-background sm:-left-[26px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  </motion.span>

                  <SpotlightCard
                    orbIcon={<Briefcase className="h-4 w-4" />}
                    sideNotches={false}
                    className="!p-5 sm:!p-6"
                  >
                    <div>
                      <div className="flex flex-col justify-between gap-2 pr-20 sm:flex-row sm:items-start sm:pr-24">
                        <div>
                          <h3 className="font-display text-base font-semibold text-ink">
                            <span className="editorial-underline inline pb-0.5">{item.role}</span>
                          </h3>
                          <p className="mt-0.5 text-sm text-accent-fg">{item.organization}</p>
                        </div>
                        <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-border/80 bg-background/70 px-2.5 py-0.5 font-mono text-[11px] text-ink-subtle">
                          {item.period} · {item.location}
                        </span>
                      </div>

                      <ul className="mt-4 space-y-2 text-sm text-ink-muted">
                        {item.highlights.map((highlight) => (
                          <li key={highlight} className="leading-relaxed">
                            • {highlight}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </SpotlightCard>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>

        {/* Separated Education & Certifications */}
        <section id="education" className="scroll-mt-24 space-y-8">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">
              Academic &amp; Engineering Training
            </p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              Education
            </h2>
          </FadeIn>

          <div className="grid grid-cols-1 gap-x-4 gap-y-7 pt-3 md:grid-cols-2">
            {EDUCATION.map((item, idx) => (
              <FadeIn
                key={`${item.institution}-${item.program}`}
                delay={idx * 0.05}
                className="h-full min-w-0"
              >
                <SpotlightCard
                  orbIcon={
                    item.institution.includes("42") ? (
                      <Terminal className="h-4 w-4" />
                    ) : (
                      <GraduationCap className="h-4 w-4" />
                    )
                  }
                  className="!p-5 sm:!p-6"
                >
                  <div>
                    <div className="pr-20">
                      <span className="inline-flex items-center rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[10px] text-accent-fg">
                        {item.period} · {item.location}
                      </span>
                      <h3 className="mt-3 font-display text-base font-semibold text-ink">
                        <span className="editorial-underline inline pb-0.5">{item.program}</span>
                      </h3>
                      <p className="mt-0.5 text-sm text-accent-fg">{item.institution}</p>
                    </div>

                    <ul className="mt-3.5 space-y-1.5 text-sm text-ink-muted">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="leading-relaxed">
                          • {highlight}
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.12} className="pt-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              Licenses &amp; Certifications
            </h3>
            <div className="mt-3 grid grid-cols-1 gap-x-4 gap-y-7 pt-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => {
                const cardBody = (
                  <SpotlightCard
                    orbIcon={<Award className="h-4 w-4" />}
                    sideNotches={false}
                    className="!p-5"
                  >
                    <div className="flex h-full flex-col justify-between gap-3">
                      <p className="pr-20 font-display text-sm font-semibold leading-snug text-ink">
                        {cert.title}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-2.5 font-mono text-xs">
                        <span className="text-accent-fg">{cert.issuer}</span>
                        <div className="flex items-center gap-2">
                          {cert.issued && (
                            <span className="text-[11px] text-ink-subtle">{cert.issued}</span>
                          )}
                          {cert.credentialUrl && (
                            <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-accent-fg transition-colors group-hover:bg-emerald-500/20">
                              <span>Verify</span>
                              <ArrowUpRight className="h-2.5 w-2.5 transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </SpotlightCard>
                );

                return cert.credentialUrl ? (
                  <a
                    key={cert.title}
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="block h-full min-w-0 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {cardBody}
                  </a>
                ) : (
                  <div key={cert.title} className="h-full min-w-0">
                    {cardBody}
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </section>

        {/* Contact */}
        <ContactSection />

        {/* Footer */}
        <footer className="flex flex-col justify-between gap-4 border-t border-border/80 pt-8 text-xs text-ink-subtle sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-ink">{PROFILE.name}</span>
            <span>·</span>
            <BangkokClock />
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              href="/resume"
              className="group inline-flex items-center gap-1 transition-colors hover:text-ink"
            >
              <span>Resume</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <GitHubIcon className="h-3.5 w-3.5" />
              <span>GitHub</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <LinkedInIcon className="h-3.5 w-3.5" />
              <span>LinkedIn</span>
              <ArrowUpRight className="h-3 w-3 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </footer>
      </main>
    </MotionConfig>
  );
}

export default function HomePage() {
  return (
    <SmoothScrollProvider>
      <PortfolioContent />
    </SmoothScrollProvider>
  );
}
