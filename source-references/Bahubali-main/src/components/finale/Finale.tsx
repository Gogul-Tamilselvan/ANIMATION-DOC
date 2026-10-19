"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion, useIsMobile } from "@/hooks/useMediaQuery";
import { preloadSequence } from "@/lib/sequence";
import { audioBus } from "@/lib/audio-cues";
import {
  FINALE_FRAMES,
  FINALE_MEDIA,
  TITLECARD_MEDIA,
  FINALE_SCROLL_VH,
  FINALE_BEATS,
} from "@/lib/finale-config";

import FrameSequenceCanvas, { type FrameSequenceHandle } from "@/components/shared/FrameSequenceCanvas";
import BattleAtmosphere, { type BattleAtmosphereHandle } from "@/components/duel/BattleAtmosphere";
import LightningLayer, { type LightningHandle } from "@/components/duel/LightningLayer";
import StormLayer, { type StormHandle } from "./StormLayer";

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const seg = (p: number, a: number, b: number) => (a === b ? (p >= b ? 1 : 0) : clamp01((p - a) / (b - a)));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/** Fight pacing curve — flat spots are deliberate holds ("slow motion"). */
const FIGHT_CURVE: [number, number][] = [
  [0.0, 0.0], [0.16, 0.15], [0.22, 0.17],
  [0.36, 0.36], [0.42, 0.38],
  [0.56, 0.57],
  [0.7, 0.71], [0.76, 0.73],
  [0.9, 0.92], [1.0, 1.0],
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
 * Finale — Phase 4, the climax (revised). Storm gathers → final title → last
 * battle (trimmed so the source's edit artifacts never show) → the final frame
 * FREEZES → the battlefield fades into darkness → a full-viewport STORM CLIMAX
 * with an intentional lightning cadence + camera vibration → sudden silence and
 * a gathering blue glow → the uploaded title-card video reveals as the true end.
 */
export default function Finale() {
  const reducedMotion = usePrefersReducedMotion();
  const isMobile = useIsMobile();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const useVideoFallback = mounted && (reducedMotion || isMobile);

  const imagesRef = useRef<HTMLImageElement[] | null>(null);
  const preStartedRef = useRef(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const worldRef = useRef<HTMLDivElement | null>(null);
  const shakeRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const atmoRef = useRef<HTMLDivElement | null>(null);
  const stormRef = useRef<HTMLDivElement | null>(null);
  const stormFillRef = useRef<HTMLDivElement | null>(null);
  const godRaysRef = useRef<HTMLDivElement | null>(null);
  const shockRef = useRef<HTMLDivElement | null>(null);
  const flareRef = useRef<HTMLDivElement | null>(null);
  const approachRef = useRef<HTMLDivElement | null>(null);
  const titleRef = useRef<HTMLDivElement | null>(null);
  const endGlowRef = useRef<HTMLDivElement | null>(null);
  const titleCardRef = useRef<HTMLVideoElement | null>(null);

  const canvasApiRef = useRef<FrameSequenceHandle | null>(null);
  const atmoCtrlRef = useRef<BattleAtmosphereHandle | null>(null);
  const lightningRef = useRef<LightningHandle | null>(null);
  const stormLayerRef = useRef<StormHandle | null>(null);

  const lastPRef = useRef(0);
  const firedRef = useRef<Record<string, boolean>>({});
  const stormActiveRef = useRef(false);
  const stormTimersRef = useRef<number[]>([]);
  const cardPlayedRef = useRef(false);

  const startPreload = () => {
    if (preStartedRef.current) return;
    preStartedRef.current = true;
    const pre = preloadSequence(FINALE_FRAMES);
    imagesRef.current = pre.images;
  };

  useIsomorphicLayoutEffect(() => {
    if (!mounted) return;
    const cleanups: Array<() => void> = [];

    const ctx = gsap.context(() => {
      const B = FINALE_BEATS;

      gsap.set(titleRef.current, { autoAlpha: 0, scale: 1.12 });
      gsap.set(godRaysRef.current, { opacity: 0 });
      gsap.set(shockRef.current, { opacity: 0, scale: 0.2 });
      gsap.set(flareRef.current, { opacity: 0 });
      gsap.set([stormFillRef.current, endGlowRef.current], { opacity: 0 });
      gsap.set(titleCardRef.current, { opacity: 0 });

      // Continuous handheld micro-motion.
      if (!reducedMotion && worldRef.current) {
        const world = worldRef.current;
        let raf = 0;
        const t0 = performance.now();
        const loop = (now: number) => {
          const t = (now - t0) / 1000;
          const x = Math.sin(t * 1.2) * 1.5 + Math.sin(t * 0.6) * 1.1;
          const y = Math.cos(t * 1.05) * 1.3 + Math.sin(t * 0.45) * 0.9;
          const r = Math.sin(t * 0.5) * 0.07;
          world.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) rotate(${r.toFixed(3)}deg)`;
          raf = requestAnimationFrame(loop);
        };
        raf = requestAnimationFrame(loop);
        cleanups.push(() => cancelAnimationFrame(raf));
      }

      // Camera shake + recoil (also used as thunder camera-vibration).
      const shake = (amp: number, recoil = false) => {
        const el = shakeRef.current;
        if (!el || reducedMotion) return;
        const tl = gsap.timeline();
        for (let i = 0; i < 4; i += 1) {
          tl.to(el, { x: rand(-amp, amp), y: rand(-amp, amp), rotation: rand(-amp, amp) * 0.04, duration: 0.05, ease: "none" });
        }
        tl.to(el, { x: 0, y: 0, rotation: 0, duration: 0.32, ease: "power2.out" });
        if (recoil) gsap.fromTo(el, { scale: 1.03 }, { scale: 1, duration: 0.55, ease: "power2.out" });
      };
      const shockwave = () => {
        const el = shockRef.current;
        if (!el || reducedMotion) return;
        gsap.killTweensOf(el);
        gsap.fromTo(el, { opacity: 0.55, scale: 0.25 }, { opacity: 0, scale: 2.6, duration: 0.75, ease: "power2.out" });
      };
      const lensFlare = () => {
        const el = flareRef.current;
        if (!el || reducedMotion) return;
        gsap.killTweensOf(el);
        gsap.fromTo(el, { opacity: 0, xPercent: -60 }, { opacity: 0.8, xPercent: 60, duration: 0.5, ease: "sine.inOut", onComplete: () => gsap.to(el, { opacity: 0, duration: 0.4 }) });
      };

      const fireImpact = (idx: number) => {
        const heavy = (B.heavyImpacts as number[]).includes(B.impacts[idx]);
        shake(heavy ? 15 : 8, heavy);
        atmoCtrlRef.current?.burst(heavy ? 32 : 16, rand(0.34, 0.66), rand(0.38, 0.6));
        if (heavy) {
          shockwave();
          if (!reducedMotion) lightningRef.current?.strike();
          if (audioBus.enabled) { audioBus.bassHit(1); audioBus.thunder(0.7); }
        } else if (audioBus.enabled) {
          audioBus.impact(0.8);
          audioBus.clash();
        }
      };

      // ---- Storm-climax lightning: an intentional, continuous cadence ----
      const clearStormTimers = () => { stormTimersRef.current.forEach((t) => clearTimeout(t)); stormTimersRef.current = []; };
      const startStorm = () => {
        if (stormActiveRef.current) return;
        stormActiveRef.current = true;
        // Full-screen strikes on a natural, slightly-varying interval.
        const strikeLoop = () => {
          if (!stormActiveRef.current) return;
          if (!reducedMotion) lightningRef.current?.strike();
          shake(rand(6, 11)); // subtle camera vibration with each strike
          atmoCtrlRef.current?.burst(Math.round(rand(10, 20)), rand(0.2, 0.8), rand(0.15, 0.5));
          if (audioBus.enabled) { audioBus.thunder(rand(0.6, 0.95)); if (Math.random() < 0.45) audioBus.bassHit(0.6); }
          stormTimersRef.current.push(window.setTimeout(strikeLoop, rand(680, 1150)));
        };
        // Dimmer internal cloud flashes between strikes → "continuous" storm.
        const flashLoop = () => {
          if (!stormActiveRef.current) return;
          stormLayerRef.current?.flash();
          stormTimersRef.current.push(window.setTimeout(flashLoop, rand(280, 520)));
        };
        stormTimersRef.current.push(window.setTimeout(strikeLoop, 140));
        stormTimersRef.current.push(window.setTimeout(flashLoop, 240));
      };
      const stopStorm = () => { stormActiveRef.current = false; clearStormTimers(); };
      cleanups.push(stopStorm);

      // Title-card playback control.
      const playCard = () => {
        const v = titleCardRef.current;
        if (!v) return;
        v.muted = !audioBus.enabled;
        try { v.currentTime = 0; } catch { /* not ready */ }
        const pr = v.play();
        if (pr) pr.catch(() => {});
      };
      const resetCard = () => {
        const v = titleCardRef.current;
        if (!v) return;
        v.pause();
        try { v.currentTime = 0; } catch { /* not ready */ }
      };

      const events: { key: string; at: number; fn: () => void }[] = [
        ...(B.stormFlashes as number[]).map((at, i) => ({ key: `sf-${i}`, at, fn: () => { stormLayerRef.current?.flash(); if (audioBus.enabled && i % 2 === 0) audioBus.thunder(0.4); } })),
        { key: "titleStrike", at: B.titleStrike, fn: () => { if (!reducedMotion) { lightningRef.current?.strike(); lensFlare(); } if (audioBus.enabled) { audioBus.thunder(0.85); audioBus.bassHit(0.6); } } },
        ...B.impacts.map((at, i) => ({ key: `impact-${i}`, at, fn: () => fireImpact(i) })),
        { key: "silence", at: B.stormEnd2, fn: () => { audioBus.stopAmbience(); if (audioBus.enabled) audioBus.whoosh(); } },
        { key: "card", at: B.cardIn, fn: () => { if (audioBus.enabled) audioBus.bassHit(0.7); } },
      ];
      const detectBeats = (p: number) => {
        const last = lastPRef.current;
        for (const e of events) {
          if (last < e.at && p >= e.at && !firedRef.current[e.key]) { firedRef.current[e.key] = true; e.fn(); }
          if (last >= e.at && p < e.at) firedRef.current[e.key] = false;
        }
        lastPRef.current = p;
      };

      // Lazy-preload finale frames when ~1.5 screens away.
      if (!useVideoFallback) {
        ScrollTrigger.create({ trigger: scrollRef.current, start: "top bottom+=150%", once: true, onEnter: () => startPreload() });
      }

      // ---- Master scrub ----
      ScrollTrigger.create({
        trigger: scrollRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;

          // The battle — scrubbed, freezing on the last frame after fightEnd.
          if (!useVideoFallback) {
            const fp = seg(p, B.fightStart, B.fightEnd);
            const idx = FINALE_FRAMES.first + Math.round(fightCurve(fp) * (FINALE_FRAMES.count - 1));
            canvasApiRef.current?.draw(idx);
          }

          // Camera: push through the fight + a slow push into the freeze, then settle.
          let scale: number;
          if (p < B.freezeEnd) scale = 1 + seg(p, B.fightStart - 0.05, B.freezeEnd) * 0.16;
          else scale = lerp(1.16, 1.06, seg(p, B.freezeEnd, B.stormStart));
          const vel = Math.abs(self.getVelocity());
          const blur = Math.min(6, vel / 1500);
          if (cameraRef.current) {
            cameraRef.current.style.transform = `scale(${scale.toFixed(4)})`;
            cameraRef.current.style.filter = blur > 0.15 ? `blur(${blur.toFixed(2)}px)` : "none";
          }

          // Veil: opening reveal (1→0), then ending darkness (0→1) that swallows the field.
          let veil: number;
          if (p < B.fightStart) veil = 1 - seg(p, 0.06, B.fightStart);
          else if (p < B.freezeEnd) veil = 0;
          else veil = seg(p, B.freezeEnd, B.darkEnd);
          if (approachRef.current) approachRef.current.style.opacity = clamp01(veil).toFixed(3);

          // Storm clouds: opening build → recede → CLIMAX (full) → silence fade.
          let storm: number;
          if (p < B.stormEnd) storm = seg(p, 0, B.stormEnd) * 0.9;
          else if (p < B.fightStart) storm = lerp(0.9, 0.28, seg(p, B.stormEnd, B.fightStart));
          else if (p < B.stormStart) storm = 0.28 * (1 - seg(p, B.fightStart, B.darkEnd));
          else if (p < B.stormEnd2) storm = seg(p, B.stormStart, B.stormStart + 0.03);
          else storm = 1 - seg(p, B.stormEnd2, B.silenceEnd);
          if (stormRef.current) stormRef.current.style.opacity = clamp01(storm).toFixed(3);

          // Surround: full-viewport storm fill + god rays peak during the climax.
          const climax = seg(p, B.stormStart, B.stormStart + 0.04) * (1 - seg(p, B.stormEnd2, B.silenceEnd));
          if (stormFillRef.current) stormFillRef.current.style.opacity = (climax * 0.95).toFixed(3);
          if (godRaysRef.current) {
            const battleRays = seg(p, B.fightStart, B.fightStart + 0.18) * (1 - seg(p, B.freezeEnd, B.darkEnd)) * 0.5;
            godRaysRef.current.style.opacity = Math.max(battleRays, climax * 0.6).toFixed(3);
          }
          // The atmosphere calms into the silence.
          if (atmoRef.current) atmoRef.current.style.opacity = (1 - seg(p, B.stormEnd2, B.silenceEnd) * 0.7).toFixed(3);

          // Final title.
          const titleO = clamp01(seg(p, B.titleIn, B.titleIn + 0.03)) * (1 - clamp01(seg(p, B.titleOut - 0.04, B.titleOut)));
          if (titleRef.current) {
            titleRef.current.style.opacity = titleO.toFixed(3);
            titleRef.current.style.transform = `scale(${lerp(1.12, 1, clamp01(seg(p, B.titleIn, B.titleIn + 0.06))).toFixed(4)})`;
            titleRef.current.style.visibility = titleO > 0.001 ? "visible" : "hidden";
          }

          // Silence: a faint blue glow gathers, then the title card reveals.
          if (endGlowRef.current) {
            const g = seg(p, B.stormEnd2, B.silenceEnd) * (1 - seg(p, B.cardFull, 1) * 0.35);
            endGlowRef.current.style.opacity = clamp01(g * 0.9).toFixed(3);
          }
          if (titleCardRef.current) titleCardRef.current.style.opacity = clamp01(seg(p, B.cardIn, B.cardFull)).toFixed(3);

          // Autonomous storm cadence only while inside the climax range.
          const inStorm = p >= B.stormStart && p < B.stormEnd2;
          if (inStorm && !stormActiveRef.current) startStorm();
          else if (!inStorm && stormActiveRef.current) stopStorm();

          // Title-card playback.
          if (p >= B.cardIn && !cardPlayedRef.current) { cardPlayedRef.current = true; playCard(); }
          else if (p < B.cardIn && cardPlayedRef.current) { cardPlayedRef.current = false; resetCard(); }

          detectBeats(p);
        },
      });

      // Ambience while the chapter is in view.
      ScrollTrigger.create({
        trigger: scrollRef.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => { if (self.isActive) audioBus.startAmbience(); else audioBus.stopAmbience(); },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, rootRef);

    return () => { cleanups.forEach((fn) => fn()); ctx.revert(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, reducedMotion, useVideoFallback]);

  return (
    <div ref={rootRef} className="finale-root">
      <div ref={scrollRef} className="finale-scroll" style={{ height: `${FINALE_SCROLL_VH}vh` }}>
        <div className="finale-stage">
          <div ref={worldRef} className="finale-world">
            <div ref={shakeRef} className="finale-shake">
              <div ref={cameraRef} className="finale-camera">
                <div className="finale-canvas-wrap" style={{ backgroundImage: `url(${FINALE_MEDIA.poster})` }}>
                  <FrameSequenceCanvas
                    ref={canvasApiRef}
                    sequence={FINALE_FRAMES}
                    imagesRef={imagesRef}
                    useVideoFallback={useVideoFallback}
                    fallbackMp4={FINALE_MEDIA.mp4}
                    poster={FINALE_MEDIA.poster}
                    className="finale-canvas"
                    focalY={0.42}
                  />
                  <div className="finale-grade" />
                </div>
              </div>

              <div className="finale-vignette" aria-hidden="true" />
              <div ref={approachRef} className="finale-approach" aria-hidden="true" />
              <BattleAtmosphere ref={atmoRef} controllerRef={atmoCtrlRef} className="finale-atmosphere" animate={!reducedMotion} />
              <div ref={stormRef} className="finale-storm">
                <StormLayer ref={stormLayerRef} className="finale-storm__inner" />
              </div>
              <div ref={stormFillRef} className="finale-stormfill" aria-hidden="true" />
              <div ref={godRaysRef} className="finale-godrays" aria-hidden="true" />
              <LightningLayer ref={lightningRef} className="finale-lightning" />
              <div ref={shockRef} className="finale-shock" aria-hidden="true" />
              <div ref={flareRef} className="finale-flare" aria-hidden="true" />
            </div>
          </div>

          <div ref={titleRef} className="finale-title">
            <span>Legends Are Forged</span>
            <span className="finale-title__accent">In Battle.</span>
          </div>

          {/* Silence → the true ending. */}
          <div ref={endGlowRef} className="finale-endglow" aria-hidden="true" />
          <video
            ref={titleCardRef}
            className="finale-titlecard"
            src={TITLECARD_MEDIA.mp4}
            poster={TITLECARD_MEDIA.poster}
            muted
            playsInline
            preload="auto"
            onTimeUpdate={(e) => {
              // Hold on the fully-formed title — the source fades to black after ~4.6s.
              if (e.currentTarget.currentTime >= 4.5) e.currentTarget.pause();
            }}
          />
        </div>
      </div>
    </div>
  );
}
