"use client";

import { motion, MotionConfig, useReducedMotion, useScroll, useSpring, useTransform } from "motion/react";
import { ArrowDown, ArrowUpRight, MapPin } from "lucide-react";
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
import { BentoGrid } from "@/components/portfolio/bento-grid";
import { CommandMenu } from "@/components/portfolio/command-menu";
import { ContactSection } from "@/components/portfolio/contact-section";
import { HeroParallax } from "@/components/portfolio/hero-parallax";
import { Navbar } from "@/components/portfolio/navbar";
import { ProjectDrawer } from "@/components/portfolio/project-drawer";
import { ProjectsSection } from "@/components/portfolio/projects-section";
import { SectionRail } from "@/components/portfolio/section-rail";
import { GitHubIcon, LinkedInIcon } from "@/components/portfolio/social-icons";
import { CERTIFICATIONS, EXPERIENCE, PROFILE, PROJECTS } from "@/data/portfolio";
import type { Project } from "@/types/portfolio";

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
  const [drawerProject, setDrawerProject] = useState<Project | null>(null);
  const experienceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setScrollPaused(introActive || commandOpen || Boolean(drawerProject));
  }, [commandOpen, drawerProject, introActive, setScrollPaused]);

  const handleFinishIntro = useCallback(() => setIntroActive(false), []);
  const handleCloseDrawer = useCallback(() => setDrawerProject(null), []);

  // Lenis scroll-out parallax on Hero
  const heroParallaxY = useTransform(scrollY, [0, 480], [0, -48]);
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
      <IntroOverlay active={introActive} onFinish={handleFinishIntro} />
      <AmbientBackground />
      <ScrollProgress />
      <Navbar onOpenCommandMenu={() => setCommandOpen(true)} />
      <SectionRail />

      <CommandMenu
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onSelectProject={(project) => setDrawerProject(project)}
        onNavigate={handleCloseDrawer}
      />

      <ProjectDrawer
        project={drawerProject}
        projects={PROJECTS}
        onSelectProject={setDrawerProject}
        onClose={handleCloseDrawer}
      />
      <BackToTop hidden={introActive || commandOpen || Boolean(drawerProject)} />

      <main className="relative z-10 mx-auto max-w-5xl space-y-20 overflow-x-clip px-4 py-12 sm:px-6 md:space-y-24 md:py-20">
        {/* Hero with multi-plane Lenis scroll parallax */}
        <section className="grid items-center gap-10 pt-2 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            style={{ y: prefersReducedMotion ? 0 : heroParallaxY }}
            className="space-y-6 will-change-transform"
          >
            <FadeIn immediate ready={!introActive} delay={0.1}>
              <div className="inline-flex max-w-full items-center gap-2 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 font-mono text-[11px] text-accent-fg backdrop-blur-xs sm:rounded-full sm:px-3.5 sm:text-xs">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
                </span>
                <span>{PROFILE.availability}</span>
              </div>
            </FadeIn>

            <FadeIn immediate ready={!introActive} delay={0.2}>
              <h1 className="font-display text-4xl font-bold leading-[1.04] tracking-[-0.035em] text-ink sm:text-5xl md:text-6xl">
                {PROFILE.name}
                <span className="text-accent">.</span>
              </h1>
              <p className="mt-3 font-mono text-base text-accent-fg sm:text-lg">
                {PROFILE.role}
              </p>
            </FadeIn>

            <FadeIn immediate ready={!introActive} delay={0.3}>
              <p className="max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
                {PROFILE.summary}
              </p>
            </FadeIn>

            <FadeIn immediate ready={!introActive} delay={0.4} className="flex flex-wrap items-center gap-3 pt-2">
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
          </motion.div>

          <HeroParallax ready={!introActive} />
        </section>

        {/* Scroll-Scrubbed Horizontal Parallax Typography Strip */}
        <KineticStrip />

        {/* Animated Engineering Bento Grid */}
        <BentoGrid onOpenCommandMenu={() => setCommandOpen(true)} />

        {/* Scroll-Scrubbed Editorial Pull Quote */}
        <ScrollQuote
          quote="Resilient software doesn't panic when networks drop or traffic spikes — it stays predictable, fast, and verifiable."
          attribution="Engineering Principle · Local-First & Systems Discipline"
        />

        {/* Projects with desktop Lenis column parallax */}
        <ProjectsSection
          onSelectProject={setDrawerProject}
          hideFloatingPill={introActive || commandOpen || Boolean(drawerProject)}
        />

        {/* Experience & Education with Scroll-Scrubbed Timeline Rail */}
        <section id="experience" className="scroll-mt-24 space-y-8">
          <FadeIn>
            <p className="font-mono text-xs uppercase tracking-wider text-accent">Background</p>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-ink">
              Experience &amp; Education
            </h2>
          </FadeIn>

          <div ref={experienceRef} className="relative pl-6 sm:pl-8">
            {/* Base vertical timeline track */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-2 top-2 w-px bg-border sm:left-3"
            />
            {/* Scroll-scrubbed emerald progress line */}
            <motion.div
              aria-hidden="true"
              style={{ scaleY: prefersReducedMotion ? 1 : expRailScaleY }}
              className="absolute bottom-2 left-2 top-2 w-[2px] -translate-x-[0.5px] origin-top bg-accent shadow-[0_0_8px_rgba(16,185,129,0.5)] sm:left-3"
            />

            <div className="space-y-4">
              {EXPERIENCE.map((item, idx) => (
                <FadeIn
                  key={`${item.organization}-${item.role}`}
                  delay={idx * 0.05}
                  className="group relative rounded-xl border border-border bg-surface/95 p-5 shadow-xs transition-[border-color] duration-200 hover:border-zinc-300 dark:hover:border-zinc-700 sm:p-6"
                >
                  {/* Timeline node */}
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-7 flex h-3 w-3 items-center justify-center rounded-full border border-emerald-500/50 bg-background sm:-left-[26px]"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent transition-transform duration-200 group-hover:scale-125" />
                  </span>

                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-center">
                    <div>
                      <h3 className="text-base font-semibold text-ink">
                        <span className="editorial-underline inline pb-0.5">{item.role}</span>
                      </h3>
                      <p className="mt-0.5 text-sm text-accent-fg">{item.organization}</p>
                    </div>
                    <span className="font-mono text-xs text-ink-subtle">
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
                </FadeIn>
              ))}
            </div>
          </div>

          <FadeIn delay={0.12} className="pt-4">
            <h3 className="font-mono text-xs uppercase tracking-wider text-ink-subtle">
              Certifications
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="rounded-xl border border-border bg-surface/95 px-4 py-3.5 transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
                >
                  <p className="text-sm font-medium text-ink">{cert.title}</p>
                  <p className="mt-0.5 font-mono text-xs text-accent-fg">{cert.issuer}</p>
                </div>
              ))}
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
