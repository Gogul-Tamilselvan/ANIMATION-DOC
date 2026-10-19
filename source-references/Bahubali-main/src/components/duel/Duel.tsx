"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion, useIsMobile } from "@/hooks/useMediaQuery";
import { preloadSequence } from "@/lib/sequence";
import { audioBus } from "@/lib/audio-cues";
import { DUEL_FRAMES, DUEL_MEDIA, DUEL_SCROLL_VH, DUEL_BEATS } from "@/lib/duel-config";

import FrameSequenceCanvas, { type FrameSequenceHandle } from "@/components/shared/FrameSequenceCanvas";
import BattleAtmosphere, { type BattleAtmosphereHandle } from "./BattleAtmosphere";
import LightningLayer, { type LightningHandle } from "./LightningLayer";
import DuelTitle from "./DuelTitle";

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
/** Normalised progress of `p` within [a, b]. */
const seg = (p: number, a: number, b: number) => (a === b ? (p >= b ? 1 : 0) : clamp01((p - a) / (b - a)));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/**
 * Frame pacing curve for the fight (fight-progress → frame-fraction). The flat
 * spots are deliberate holds so dramatic beats "breathe" instead of racing by.
 */
const FIGHT_CURVE: [number, number][] = [
  [0.0, 0.0],
  [0.14, 0.14],
  [0.21, 0.16],
  [0.34, 0.35],
  [0.41, 0.37],
  [0.54, 0.55],
  [0.61, 0.57],
  [0.74, 0.75],
  [0.81, 0.77],
  [0.92, 0.94],
  [1.0, 1.0],
];
function fightCurve(fp: number): number {
  const c = FIGHT_CURVE;
  for (let i = 1; i < c.length; i += 1) {
    if (fp <= c[i][0]) {
      const [p0, f0] = c[i - 1];
      const [p1, f1] = c[i];
      const t = p1 === p0 ? 0 : (fp - p0) / (p1 - p0);
      return f0 + (f1 - f0) * t;
    }
  }
  return 1;
}

/**
 * Duel — Phase 2. Continues seamlessly from the hero's black ending into the
 * dark approach, the lightning reveal, the monumental title, and the
 * scroll-scrubbed battle with cinematic camera work and synchronized audio.
 */
export default function Duel() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);

  const imagesRef = useRef<HTMLImageElement[] | null>(null);
  const preStartedRef = useRef(false);

  // Element refs.
  const rootRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null); // handheld
  const shakeRef = useRef<HTMLDivElement | null>(null); // impact shake
  const cameraRef = useRef<HTMLDivElement | null>(null); // push-in
  const atmoRef = useRef<HTMLDivElement | null>(null);
  const approachRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const exitRef = useRef<HTMLDivElement | null>(null);

  const canvasApiRef = useRef<FrameSequenceHandle | null>(null);
  const atmoCtrlRef = useRef<BattleAtmosphereHandle | null>(null);
  const lightningRef = useRef<LightningHandle | null>(null);

  const lastPRef = useRef(0);
  const firedRef = useRef<Record<string, boolean>>({});

  // Resolve device profile after mount (so we don't preload frames on mobile).
  useEffect(() => setMounted(true), []);
  const useVideoFallback = mounted && (reducedMotion || isMobile);

  const startPreload = () => {
    if (preStartedRef.current) return;
    preStartedRef.current = true;
    const pre = preloadSequence(DUEL_FRAMES);
    imagesRef.current = pre.images; // frames pop in progressively; draw() guards per-frame
  };

  // --- Camera shake (impacts) ---
  const shake = (amp: number, recoil = false) => {
    const el = shakeRef.current;
    if (!el || reducedMotion) return;
    const tl = gsap.timeline();
    for (let i = 0; i < 5; i += 1) {
      tl.to(el, {
        x: rand(-amp, amp),
        y: rand(-amp, amp),
        rotation: rand(-amp, amp) * 0.05,
        duration: 0.045,
        ease: "none",
      });
    }
    tl.to(el, { x: 0, y: 0, rotation: 0, duration: 0.32, ease: "power2.out" });
    if (recoil) {
      gsap.fromTo(el, { scale: 1.028 }, { scale: 1, duration: 0.5, ease: "power2.out" });
    }
  };

  const fireLightning = () => {
    lightningRef.current?.strike();
    shake(15, true);
    atmoCtrlRef.current?.burst(34, 0.5, 0.4);
    if (audioBus.enabled) audioBus.thunder();
  };
  const fireImpact = (idx: number) => {
    const heavy = idx % 2 === 0;
    shake(heavy ? 12 : 8, heavy);
    atmoCtrlRef.current?.burst(heavy ? 26 : 16, rand(0.35, 0.65), rand(0.4, 0.6));
    if (audioBus.enabled) {
      audioBus.impact(heavy ? 1 : 0.7);
      if (!heavy) audioBus.clash();
    }
  };

  // --- Master setup ---
  useIsomorphicLayoutEffect(() => {
    if (!mounted) return;

    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      // Initial states (approach veil opaque = seamless black seam from hero).
      gsap.set(approachRef.current, { opacity: 1 });
      gsap.set(titleRef.current, { opacity: 0, scale: 1.05 });
      gsap.set(exitRef.current, { opacity: 0 });
      if (cameraRef.current) cameraRef.current.style.transform = "scale(1)";

      // Continuous handheld micro-motion (skipped for reduced motion).
      if (!reducedMotion && worldRef.current) {
        const world = worldRef.current;
        let raf = 0;
        const t0 = performance.now();
        const loop = (now: number) => {
          const t = (now - t0) / 1000;
          const x = Math.sin(t * 1.3) * 1.4 + Math.sin(t * 0.7) * 1.0;
          const y = Math.cos(t * 1.1) * 1.2 + Math.sin(t * 0.5) * 0.8;
          const r = Math.sin(t * 0.6) * 0.06;
          world.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(3)}deg)`;
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        cleanups.push(() => cancelAnimationFrame(raf));
      }

      const { lightning, titleIn, titleOut, fightStart, fightEnd, impacts } = DUEL_BEATS;
      const beats = [
        { key: "lightning", at: lightning },
        ...impacts.map((at, i) => ({ key: `impact-${i}`, at, idx: i })),
      ];

      const detectBeats = (p: number) => {
        const last = lastPRef.current;
        for (const b of beats) {
          if (last < b.at && p >= b.at && !firedRef.current[b.key]) {
            firedRef.current[b.key] = true;
            if (b.key === "lightning") fireLightning();
            else fireImpact((b as { idx: number }).idx);
          }
          // Re-arm when scrubbing back up past a beat.
          if (last >= b.at && p < b.at) firedRef.current[b.key] = false;
        }
        lastPRef.current = p;
      };

      if (useVideoFallback) {
        // Lighter mobile path: reveal on enter, one flash, static title beat.
        const el = scrollRef.current;
        if (el) {
          const io = new IntersectionObserver(
            (entries) => {
              if (!entries[0].isIntersecting) return;
              io.disconnect();
              gsap.to(approachRef.current, { opacity: 0.15, duration: 2.4, ease: "power2.inOut" });
              gsap.delayedCall(0.9, () => {
                if (!reducedMotion) fireLightning();
                gsap.to(titleRef.current, { opacity: 1, scale: 1, duration: 1.6, ease: "power2.out" });
              });
              gsap.to(titleRef.current, { opacity: 0, duration: 1.4, delay: 5.2, ease: "power2.in" });
            },
            { threshold: 0.35 },
          );
          io.observe(el);
          cleanups.push(() => io.disconnect());
        }
        return;
      }

      // Desktop: lazy-preload frames when approaching, then scrub.
      if (scrollRef.current) {
        const io = new IntersectionObserver(
          (entries) => {
            if (entries[0].isIntersecting) {
              startPreload();
              io.disconnect();
            }
          },
          { rootMargin: "150% 0px" },
        );
        io.observe(scrollRef.current);
        cleanups.push(() => io.disconnect());
      }

      ScrollTrigger.create({
        trigger: scrollRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;

          // The film — scrubbed with holds.
          const fp = seg(p, fightStart, fightEnd);
          const ff = fightCurve(fp);
          const idx = DUEL_FRAMES.first + Math.round(ff * (DUEL_FRAMES.count - 1));
          canvasApiRef.current?.draw(idx);

          // Slow forward camera push during the fight.
          const push = 1 + seg(p, fightStart - 0.05, 1) * 0.14;
          if (cameraRef.current) cameraRef.current.style.transform = `scale(${push.toFixed(4)})`;

          // Approach veil: opaque black → dark reveal → clear by fightStart.
          const veil =
            p < lightning
              ? 1 - seg(p, 0, lightning) * 0.34
              : 0.66 * (1 - seg(p, lightning, fightStart));
          if (approachRef.current) approachRef.current.style.opacity = clamp01(veil).toFixed(3);

          // Title: in → hold → out.
          const titleO = clamp01(seg(p, titleIn, titleIn + 0.025)) * (1 - clamp01(seg(p, titleOut - 0.03, titleOut)));
          if (titleRef.current) {
            titleRef.current.style.opacity = titleO.toFixed(3);
            titleRef.current.style.transform = `scale(${(1 + (1 - titleO) * 0.04).toFixed(4)})`;
          }

          // Exit darkening for a seamless hand-off to whatever follows.
          if (exitRef.current) exitRef.current.style.opacity = seg(p, 0.94, 1).toFixed(3);

          // Fog density (thicker before the strike) via a CSS variable.
          const fog = p < lightning ? 1 : Math.max(0.42, 1 - seg(p, lightning, fightStart) * 0.58);
          rootRef.current?.style.setProperty("--duel-fog", fog.toFixed(3));

          // Audio tension.
          if (audioBus.enabled) {
            const tension =
              p < lightning ? seg(p, 0, lightning) : Math.max(0, 0.28 * (1 - seg(p, lightning, fightEnd)));
            audioBus.setTension(tension);
          }

          detectBeats(p);
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, rootRef);

    return () => {
      cleanups.forEach((fn) => fn());
      ctx.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, reducedMotion, useVideoFallback]);

  return (
    <div ref={rootRef} className="duel-root">
      <div
        ref={scrollRef}
        className="duel-scroll"
        style={{ height: useVideoFallback ? "100svh" : `${DUEL_SCROLL_VH}vh` }}
      >
        <div className="duel-stage">
          <div ref={worldRef} className="duel-world">
            <div ref={shakeRef} className="duel-shake">
              <div ref={cameraRef} className="duel-camera">
                <div
                  className="duel-canvas-wrap"
                  style={{ backgroundImage: `url(${DUEL_MEDIA.poster})` }}
                >
                  <FrameSequenceCanvas
                    ref={canvasApiRef}
                    sequence={DUEL_FRAMES}
                    imagesRef={imagesRef}
                    useVideoFallback={useVideoFallback}
                    fallbackMp4={DUEL_MEDIA.mp4}
                    poster={DUEL_MEDIA.poster}
                    className="duel-canvas"
                    focalY={0.45}
                  />
                  <div className="duel-grade" />
                </div>
              </div>
              <BattleAtmosphere
                ref={atmoRef}
                controllerRef={atmoCtrlRef}
                className="duel-atmosphere"
                animate={!reducedMotion}
              />
            </div>
          </div>

          <div className="duel-vignette" aria-hidden="true" />
          <div ref={approachRef} className="duel-approach" aria-hidden="true" />
          <LightningLayer ref={lightningRef} className="duel-lightning" />
          <DuelTitle ref={titleRef} />
          <div ref={exitRef} className="duel-exit" aria-hidden="true" />
        </div>
      </div>
    </div>
  );
}
