"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";

declare global {
  // eslint-disable-next-line no-var
  var __lenis: Lenis | undefined;
}

/**
 * Wraps the app in Lenis smooth scrolling, driven by GSAP's ticker and synced
 * to ScrollTrigger. The heavy `duration`/easing give scroll real cinematic
 * weight. Reduced-motion users keep native scrolling.
 *
 * Placed in the root layout so every future section inherits the same feel.
 */
export default function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // heavy expo-out
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.1,
      gestureOrientation: "vertical",
    });

    globalThis.__lenis = lenis;

    // Keep ScrollTrigger perfectly in step with Lenis' virtual scroll.
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => lenis.raf(time * 1000); // gsap ticker = seconds
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(raf);
      lenis.destroy();
      globalThis.__lenis = undefined;
    };
  }, [reducedMotion]);

  return <>{children}</>;
}
