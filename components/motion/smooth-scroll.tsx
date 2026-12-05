"use client";

import Lenis from "lenis";
import { type MotionValue, motionValue, useSpring } from "motion/react";
import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";

interface LenisContextValue {
  scrollY: MotionValue<number>;
  scrollProgress: MotionValue<number>;
  scrollVelocity: MotionValue<number>;
  scrollTo: (target: string | number | HTMLElement) => void;
  setScrollPaused: (paused: boolean) => void;
}

const fallbackScrollY = motionValue(0);
const fallbackProgress = motionValue(0);
const fallbackVelocity = motionValue(0);

const LenisContext = createContext<LenisContextValue>({
  scrollY: fallbackScrollY,
  scrollProgress: fallbackProgress,
  scrollVelocity: fallbackVelocity,
  scrollTo: () => {},
  setScrollPaused: () => {},
});

export function useLenisScroll() {
  return useContext(LenisContext);
}

interface SmoothScrollProviderProps {
  children: ReactNode;
}

export function SmoothScrollProvider({ children }: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const [paused, setPaused] = useState(false);
  const scrollY = useMemo(() => motionValue(0), []);
  const scrollProgress = useMemo(() => motionValue(0), []);
  const rawVelocity = useMemo(() => motionValue(0), []);
  const scrollVelocity = useSpring(rawVelocity, {
    stiffness: 180,
    damping: 26,
    mass: 0.4,
  });

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.13,
      smoothWheel: true,
      autoRaf: true,
      anchors: true,
      allowNestedScroll: true,
      respectReducedMotion: true,
    });

    lenisRef.current = lenis;

    const unsubscribe = lenis.on("scroll", (instance) => {
      scrollY.set(instance.scroll);
      scrollProgress.set(instance.progress);
      rawVelocity.set(instance.velocity);
    });

    // Ensure touch/mobile native momentum scroll (where Lenis syncTouch is off) still drives parallax smoothly
    const syncNativeScroll = () => {
      if (lenis.isScrolling) return;
      const top = window.scrollY;
      scrollY.set(top);
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgress.set(Math.min(1, Math.max(0, top / maxScroll)));
    };

    syncNativeScroll();
    window.addEventListener("scroll", syncNativeScroll, { passive: true });
    window.addEventListener("resize", syncNativeScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", syncNativeScroll);
      window.removeEventListener("resize", syncNativeScroll);
      unsubscribe();
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [rawVelocity, scrollProgress, scrollY]);

  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (paused) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [paused]);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.05 });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const setScrollPaused = useCallback((nextPaused: boolean) => {
    setPaused(nextPaused);
  }, []);

  const value = useMemo(
    () => ({
      scrollY,
      scrollProgress,
      scrollVelocity,
      scrollTo,
      setScrollPaused,
    }),
    [scrollProgress, scrollTo, scrollVelocity, scrollY, setScrollPaused]
  );

  return <LenisContext.Provider value={value}>{children}</LenisContext.Provider>;
}
