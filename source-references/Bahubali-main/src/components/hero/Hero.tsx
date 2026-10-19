"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { FRAMES, HERO_SCROLL_VH, INTRO } from "@/lib/hero-config";
import { preloadFrames } from "@/lib/preloadFrames";
import { usePrefersReducedMotion, useIsMobile } from "@/hooks/useMediaQuery";

import CinematicLoader from "./CinematicLoader";
import HeroCanvas, { type HeroCanvasHandle } from "./HeroCanvas";
import AtmosphereLayer from "./AtmosphereLayer";
import Navbar from "./Navbar";
import HeroHeadline from "./HeroHeadline";
import ScrollIndicator from "./ScrollIndicator";
import CustomCursor from "./CustomCursor";
import SoundToggle from "./SoundToggle";

/** Minimum time Scene One (the black void) holds, even if frames load instantly. */
const MIN_VOID_MS = 1200;

/**
 * Hero — the master orchestrator.
 *
 * Flow:
 *   1. Scene One: a black void that preloads the frame sequence.
 *   2. Intro (time-based): the divine glow, atmosphere and first frame fade in,
 *      then the three headline lines reveal with breathing pauses, and finally
 *      the "Scroll to Begin" invitation.
 *   3. Scroll (pinned scrub): scroll position scrubs the film frame-by-frame
 *      with a slow camera push while the headline hands off to the footage.
 *
 * Mobile / reduced-motion get a lighter path: a muted looping video instead of
 * the frame scrub, and native scrolling.
 */
export default function Hero() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();

  // Resolve the device profile only after mount so we never ship 13MB of
  // frames to a phone on the strength of an SSR guess.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const useVideoFallback = mounted && (reducedMotion || isMobile);

  const [progress, setProgress] = useState(0);
  const [ready, setReady] = useState(false);

  const imagesRef = useRef<HTMLImageElement[] | null>(null);
  const canvasApiRef = useRef<HeroCanvasHandle | null>(null);

  // Element refs for the GSAP timelines.
  const rootRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const canvasWrapRef = useRef<HTMLDivElement | null>(null);
  const atmosphereRef = useRef<HTMLDivElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const headlineRef = useRef<HTMLDivElement | null>(null);
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const soundRef = useRef<HTMLDivElement | null>(null);
  const loaderRef = useRef<HTMLDivElement | null>(null);
  const endFadeRef = useRef<HTMLDivElement | null>(null);

  // --- Preload the frames (desktop) or short-circuit (fallback) ---
  useEffect(() => {
    if (!mounted) return;

    const start = performance.now();
    const reveal = () => {
      const wait = Math.max(0, MIN_VOID_MS - (performance.now() - start));
      window.setTimeout(() => setReady(true), wait);
    };

    if (useVideoFallback) {
      setProgress(1);
      reveal();
      return;
    }

    // Progressive reveal: begin once enough frames have loaded; the rest stream
    // in behind the ~10s intro (the canvas draws the nearest loaded frame
    // meanwhile), so the higher-res 2.5K frames never block the opening.
    let revealed = false;
    const doReveal = () => {
      if (revealed) return;
      revealed = true;
      reveal();
    };
    const pre = preloadFrames((p) => {
      setProgress(p);
      if (p >= 0.12) doReveal();
    });
    imagesRef.current = pre.images;
    pre.promise.then(doReveal);
    return () => pre.cancel();
  }, [mounted, useVideoFallback]);

  // --- Build the master timelines once frames are ready ---
  useIsomorphicLayoutEffect(() => {
    if (!ready || !rootRef.current) return;

    // Paint the opening frame so it's there the instant the canvas fades in.
    if (!useVideoFallback) canvasApiRef.current?.draw(FRAMES.first);

    const ctx = gsap.context(() => {
      const lines = gsap.utils.toArray<HTMLElement>(".hero-line");

      // Hidden starting state (set pre-paint to avoid any flash).
      gsap.set(canvasWrapRef.current, { autoAlpha: 0 });
      gsap.set(atmosphereRef.current, { autoAlpha: 0 });
      gsap.set(navRef.current, { opacity: 0 });
      gsap.set(lines, { autoAlpha: 0, yPercent: 42, filter: "blur(14px)" });
      gsap.set([indicatorRef.current, soundRef.current], { autoAlpha: 0 });
      gsap.set(endFadeRef.current, { opacity: 0 });

      // ---------- INTRO (time-based reveal) ----------
      const intro = gsap.timeline({ defaults: { ease: "power2.out" } });
      intro
        .to(loaderRef.current, { autoAlpha: 0, duration: 1.4, ease: "power1.inOut" }, 0)
        .to(atmosphereRef.current, { autoAlpha: 1, duration: 2.4 }, INTRO.atmosphere)
        .fromTo(
          canvasWrapRef.current,
          { scale: 1.08 },
          { autoAlpha: 1, scale: 1.0, duration: 3.4, ease: "power2.out" },
          INTRO.video,
        )
        // Navigation: ghost in to ~20%, then ramp to full presence.
        .to(navRef.current, { opacity: 0.2, duration: 2.0 }, INTRO.atmosphere)
        .to(navRef.current, { opacity: 1, duration: 2.4 }, INTRO.nav)
        .to(lines[0], { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 1.7 }, INTRO.line1)
        .to(lines[1], { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 1.7 }, INTRO.line2)
        .to(lines[2], { autoAlpha: 1, yPercent: 0, filter: "blur(0px)", duration: 1.9 }, INTRO.line3)
        .to(
          [indicatorRef.current, soundRef.current],
          { autoAlpha: 1, duration: 1.6, stagger: 0.15 },
          INTRO.indicator,
        );

      // ---------- SCROLL SCRUB (desktop only) ----------
      if (!useVideoFallback) {
        const proxy = { f: FRAMES.first };
        let introKilled = false;

        const scrub = gsap.timeline({
          scrollTrigger: {
            trigger: scrollRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              // The instant the visitor takes control, stop the intro reveal
              // and snap the UI to a settled state so nothing competes.
              if (!introKilled && self.progress > 0.001) {
                introKilled = true;
                intro.pause();
                gsap.to(lines, {
                  autoAlpha: 1,
                  yPercent: 0,
                  filter: "blur(0px)",
                  duration: 0.5,
                  overwrite: true,
                });
                gsap.to(navRef.current, { opacity: 1, duration: 0.4, overwrite: true });
                gsap.to(soundRef.current, { autoAlpha: 1, duration: 0.4, overwrite: true });
              }
            },
          },
        });

        // The film itself — scroll drives the frame index linearly.
        scrub.to(
          proxy,
          {
            f: FRAMES.count,
            ease: "none",
            duration: 1,
            onUpdate: () => canvasApiRef.current?.draw(proxy.f),
          },
          0,
        );
        // Slow, subtle forward camera push.
        scrub.to(cameraRef.current, { scale: 1.12, ease: "none", duration: 1 }, 0);
        // Headline hands off to the footage over the first third.
        scrub.to(
          headlineRef.current,
          { autoAlpha: 0, yPercent: -8, filter: "blur(12px)", ease: "power1.in", duration: 0.32 },
          0,
        );
        // Invitation clears immediately once scrolling begins.
        scrub.to(indicatorRef.current, { autoAlpha: 0, duration: 0.06 }, 0);
        // Seamless darkening into whatever comes next.
        scrub.to(endFadeRef.current, { opacity: 1, ease: "power1.in", duration: 0.28 }, 0.72);
      }

      // Recalculate trigger positions after layout/fonts settle.
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, rootRef);

    return () => ctx.revert();
  }, [ready, useVideoFallback]);

  return (
    <div ref={rootRef} className="cinematic-root">
      <CustomCursor />

      <Navbar ref={navRef} />
      <SoundToggle ref={soundRef} className="hero-ui-sound" />

      <div
        ref={scrollRef}
        className="hero-scroll"
        style={{ height: useVideoFallback ? "100svh" : `${HERO_SCROLL_VH}vh` }}
      >
        <div className="hero-stage">
          {/* Camera layer — scrub scales this for the forward push. */}
          <div ref={cameraRef} className="hero-camera">
            <div ref={canvasWrapRef} className="hero-canvas-wrap">
              {/* Independent, endlessly-breathing layer so the frame is never static. */}
              <div className="hero-breathe">
                <HeroCanvas
                  ref={canvasApiRef}
                  imagesRef={imagesRef}
                  useVideoFallback={useVideoFallback}
                  className="hero-canvas"
                />
              </div>
              {/* Cinematic colour grade sits over the footage, under the atmosphere. */}
              <div className="hero-grade" aria-hidden="true" />
            </div>
          </div>

          {/* Atmosphere sits above the footage, full-bleed (doesn't zoom) for depth. */}
          <AtmosphereLayer
            ref={atmosphereRef}
            className="hero-atmosphere"
            animate={!reducedMotion}
          />

          {/* Foreground story. */}
          <HeroHeadline ref={headlineRef} />
          <ScrollIndicator ref={indicatorRef} />

          {/* Exit darkening. */}
          <div ref={endFadeRef} className="hero-endfade" aria-hidden="true" />
        </div>
      </div>

      <CinematicLoader ref={loaderRef} progress={progress} />
    </div>
  );
}
