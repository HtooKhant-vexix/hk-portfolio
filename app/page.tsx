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
import { BentoGrid } from "@/components/portfolio/bento-grid";
import { CapabilitiesGrid } from "@/components/portfolio/capabilities-grid";
import { ContactSection } from "@/components/portfolio/contact-section";
import { FaqAccordion } from "@/components/portfolio/faq-accordion";
import { HeroNodeDiagram } from "@/components/portfolio/hero-node-diagram";
import { HeroParallax } from "@/components/portfolio/hero-parallax";
import { Navbar } from "@/components/portfolio/navbar";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { SectionRail } from "@/components/portfolio/section-rail";
import { GitHubIcon, LinkedInIcon } from "@/components/portfolio/social-icons";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, PROFILE, PROJECTS } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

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

function WordReveal({
  text,
  ready,
  baseDelay = 0.08,
  stepDelay = 0.045,
  className,
  suffix,
}: {
  text: string;
  ready: boolean;
  baseDelay?: number;
  stepDelay?: number;
  className?: string;
  suffix?: React.ReactNode;
}) {
  const prefersReducedMotion = useReducedMotion();
  const words = text.split(/\s+/);

  return (
    <span className={className}>
      {words.map((word, idx) => {
        const isLast = idx === words.length - 1;
        return (
          <motion.span
            key={`${word}-${idx}`}
            data-hero-reveal=""
            initial={false}
            animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : {
                    duration: 0.5,
                    delay: ready ? baseDelay + idx * stepDelay : 0,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className="mr-[0.26em] inline-block last:mr-0"
          >
            {word}
            {isLast ? suffix : null}
          </motion.span>
        );
      })}
    </span>
  );
}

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
    <span className="font-mono text-xs text-ink-subtle">
      Bangkok {time ? `${time} ICT` : "ICT"}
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
      <BackToTop hidden={introActive || commandOpen || Boolean(drawerProject) || archiveOpen} />

      <main id="main-content" className="relative z-10 overflow-x-clip">
        {/* Band 1: Dark Hero with Top-Right Diagonal Beam, Word-by-Word Reveal & Glowing Node Diagram */}
        <div className="section-dark relative overflow-hidden border-b border-white/10">
          {/* Single subtle diagonal radial-gradient accent beam from top-right */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 68% 54% at 88% 8%, rgba(16, 185, 129, 0.24), rgba(16, 185, 129, 0.06) 46%, transparent 74%)",
            }}
            className="pointer-events-none absolute -top-24 -right-24 h-[38rem] w-[48rem] -rotate-12"
          />

          <div className="relative z-10 mx-auto max-w-5xl space-y-12 px-4 pt-24 pb-16 sm:px-6 md:pt-28 md:pb-24">
            <section className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
              <motion.div
                style={
                  prefersReducedMotion
                    ? undefined
                    : { y: heroParallaxY, opacity: heroParallaxOpacity }
                }
                className="min-w-0 space-y-6 will-change-transform"
              >
                <FadeIn immediate ready={!introActive} delay={0.04} yOffset={16}>
                  <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-accent-fg sm:rounded-full sm:px-3.5 sm:text-xs">
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                    </span>
                    <span>{PROFILE.availability}</span>
                  </div>
                </FadeIn>

                <div>
                  <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl md:text-6xl">
                    <WordReveal
                      text={PROFILE.name}
                      ready={!introActive}
                      baseDelay={0.06}
                      stepDelay={0.05}
                      suffix={<span className="text-accent">.</span>}
                    />
                  </h1>
                  <p className="mt-3 font-mono text-base text-accent-fg sm:text-lg">
                    <WordReveal
                      text={PROFILE.role}
                      ready={!introActive}
                      baseDelay={0.18}
                      stepDelay={0.045}
                    />
                  </p>
                </div>

                <FadeIn immediate ready={!introActive} delay={0.22} yOffset={20}>
                  <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                    {PROFILE.summary}
                  </p>
                </FadeIn>

                <FadeIn
                  immediate
                  ready={!introActive}
                  delay={0.26}
                  yOffset={18}
                  className="flex flex-wrap items-center gap-3 pt-2"
                >
                  <a
                    href="#projects"
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo("#projects");
                    }}
                    className="group inline-flex items-center gap-1.5 rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-zinc-950 shadow-sm transition-all duration-150 hover:opacity-90 active:scale-[0.97]"
                  >
                    <span>Explore Case Studies</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 ease-out group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm text-ink shadow-xs transition-all duration-150 hover:border-emerald-500/40 active:scale-[0.97]"
                  >
                    <GitHubIcon className="h-4 w-4 transition-transform duration-200 ease-out group-hover:scale-105" />
                    <span>GitHub</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5 px-2 font-mono text-xs text-ink-subtle">
                    <MapPin className="h-3.5 w-3.5 text-accent" />
                    {PROFILE.location}
                  </span>
                </FadeIn>

                <FadeIn immediate ready={!introActive} delay={0.3} yOffset={14}>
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

            {/* Glowing Full-Stack Architecture Node Diagram */}
            <HeroNodeDiagram ready={!introActive} />
          </div>
        </div>

        {/* Band 2: Light About / Stack Overview + Marquee */}
        <div className="section-light border-b border-zinc-200/80 py-16 md:py-24">
          <div className="mx-auto max-w-5xl space-y-12 px-4 sm:px-6">
            <BentoGrid onOpenCommandMenu={handleOpenCommandMenu} />
          </div>
        </div>

        {/* Band 3: Dark Featured Projects Asymmetrical Bento + Philosophy Pull Section */}
        <div className="section-dark border-b border-white/10">
          <div className="mx-auto max-w-5xl space-y-16 px-4 pt-16 pb-4 sm:px-6 md:pt-24">
            <KineticStrip />

            <ProjectsSection
              onSelectProject={handleSelectProject}
              onOpenArchive={handleOpenArchive}
              hideFloatingPill={introActive || commandOpen || Boolean(drawerProject) || archiveOpen}
            />
          </div>

          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <ScrollQuote
              quote="Resilient software doesn't panic when networks drop or traffic spikes — it stays predictable, fast, and verifiable."
              attribution="Engineering Principle · Local-First & Systems Discipline"
            />
          </div>
        </div>

        {/* Band 4: Light Experience & Capabilities 3-Column Grid */}
        <div className="section-light border-b border-zinc-200/80 py-16 md:py-24">
          <div className="mx-auto max-w-5xl space-y-14 px-4 sm:px-6">
            <section id="experience" className="scroll-mt-24 space-y-10">
              <FadeIn className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Domains &amp; Career
                  </p>
                  <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink">
                    Capabilities &amp; Work Experience
                  </h2>
                </div>
                <p className="max-w-md text-sm text-ink-muted">
                  Production engineering across full-stack web apps, mobile hardware terminals, and
                  real-time telemetry.
                </p>
              </FadeIn>

              {/* 3-Column Minimal Capabilities Grid */}
              <CapabilitiesGrid />

              {/* Work Experience with Scroll-Scrubbed Timeline Rail */}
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
                  className="absolute bottom-2 left-2 top-4 w-[2px] -translate-x-[0.5px] origin-top bg-accent shadow-[0_0_8px_rgba(4,120,87,0.4)] sm:left-3"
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
                        initial={
                          prefersReducedMotion
                            ? { scale: 1, opacity: 1 }
                            : { scale: 0.55, opacity: 0.35 }
                        }
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true, amount: "some", margin: "0px 0px -60px 0px" }}
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 24,
                          delay: idx * 0.04,
                        }}
                        className="absolute -left-[22px] top-8 z-20 flex h-3 w-3 items-center justify-center rounded-full border border-emerald-600/40 bg-background sm:-left-[26px]"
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
                            <span className="inline-flex w-fit shrink-0 items-center rounded-full border border-border/80 bg-background px-2.5 py-0.5 font-mono text-[11px] text-ink-subtle">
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
          </div>
        </div>

        {/* Band 5: Dark Education, Certifications & Engineering FAQ */}
        <div className="section-dark border-b border-white/10 py-16 md:py-24">
          <div className="mx-auto max-w-5xl px-4 sm:px-6">
            <section id="education" className="scroll-mt-24 space-y-8">
              <FadeIn>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Academic &amp; Engineering Training
                </p>
                <h2 className="mt-1 font-display text-3xl font-bold tracking-tight text-ink">
                  Education &amp; Credentials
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

              {/* Engineering & Role FAQ Accordion */}
              <FaqAccordion />
            </section>
          </div>
        </div>

        {/* Band 6: Dark Contact CTA over Glowing Horizon + Structured Multi-Column Footer */}
        <div className="section-dark relative overflow-hidden pt-16 pb-12 md:pt-24 md:pb-16">
          {/* Glowing curved horizon gradient rising from bottom edge */}
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(ellipse 72% 48% at 50% 100%, rgba(16, 185, 129, 0.22), rgba(6, 95, 70, 0.08) 48%, transparent 74%)",
            }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[28rem]"
          />
          <svg
            aria-hidden="true"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 w-full opacity-75"
          >
            <defs>
              <linearGradient id="contactHorizon" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="rgba(16, 185, 129, 0)" />
                <stop offset="50%" stopColor="rgba(52, 211, 153, 0.65)" />
                <stop offset="100%" stopColor="rgba(16, 185, 129, 0)" />
              </linearGradient>
            </defs>
            <path
              d="M 0 118 Q 600 8 1200 118"
              fill="none"
              stroke="url(#contactHorizon)"
              strokeWidth="1.5"
            />
          </svg>

          <div className="relative z-10 mx-auto max-w-5xl space-y-20 px-4 sm:px-6">
            <ContactSection />

            {/* Structured Multi-Column Footer */}
            <footer className="border-t border-white/10 pt-12 text-xs text-ink-subtle">
              <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
                <div className="space-y-3 md:col-span-2">
                  <div className="flex items-center gap-2 font-display text-base font-bold text-ink">
                    <span>
                      {PROFILE.name}
                      <span className="text-accent">.</span>
                    </span>
                  </div>
                  <p className="max-w-sm text-xs leading-relaxed text-ink-muted">
                    {PROFILE.role} &amp; 42 Bangkok Common Core cadet building reliable web,
                    mobile, IoT, and C systems.
                  </p>
                  <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 font-mono text-[10px] text-accent-fg">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>Open to Full-Stack Roles Worldwide</span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink">
                    Sections
                  </p>
                  <ul className="space-y-2">
                    {[
                      { label: "Stack & About", href: "#skills" },
                      { label: "Projects", href: "#projects" },
                      { label: "Experience", href: "#experience" },
                      { label: "Education & FAQ", href: "#education" },
                      { label: "Contact", href: "#contact" },
                    ].map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            scrollTo(item.href);
                          }}
                          className="transition-colors hover:text-accent-fg"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2.5">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-ink">
                    Connect &amp; Archive
                  </p>
                  <ul className="space-y-2">
                    <li>
                      <Link
                        href="/projects"
                        className="group inline-flex items-center gap-1 transition-colors hover:text-ink"
                      >
                        <span>Project Archive</span>
                        <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                    <li>
                      <Link
                        href="/resume"
                        className="group inline-flex items-center gap-1 transition-colors hover:text-ink"
                      >
                        <span>Resume (PDF)</span>
                        <ArrowUpRight className="h-3 w-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                    </li>
                    <li>
                      <a
                        href={PROFILE.github}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>GitHub</span>
                      </a>
                    </li>
                    <li>
                      <a
                        href={PROFILE.linkedin}
                        target="_blank"
                        rel="noreferrer"
                        className="group inline-flex items-center gap-1.5 transition-colors hover:text-ink"
                      >
                        <LinkedInIcon className="h-3.5 w-3.5" />
                        <span>LinkedIn</span>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
                <span className="font-mono text-[11px] text-ink-subtle">
                  © {new Date().getFullYear()} {PROFILE.name}. Built with Next.js 16 &amp; Motion.
                </span>
                <BangkokClock />
              </div>
            </footer>
          </div>
        </div>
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
