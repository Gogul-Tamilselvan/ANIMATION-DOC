"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useIsomorphicLayoutEffect } from "@/lib/useIsomorphicLayoutEffect";
import { usePrefersReducedMotion } from "@/hooks/useMediaQuery";
import { audioBus } from "@/lib/audio-cues";
import { PROPHECY_TITLES, PROPHECY_SCROLL_VH, type ProphecyTitle } from "@/lib/prophecy-config";

import ProphecyAtmosphere from "./ProphecyAtmosphere";
import TitleScene from "./TitleScene";
import LightningLayer, { type LightningHandle } from "@/components/duel/LightningLayer";

const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const seg = (p: number, a: number, b: number) => (a === b ? (p >= b ? 1 : 0) : clamp01((p - a) / (b - a)));
const rand = (a: number, b: number) => a + Math.random() * (b - a);

/**
 * Prophecy — Phase 3. A pure-typography chapter: four monumental titles, each
 * owning the whole screen in turn, revealed by scroll with a DISTINCT
 * handcrafted animation (emerge from dark / lightning / dust + energy /
 * thunder + smoke). No video — only type, light, atmosphere and motion.
 *
 * Each title has a paused GSAP timeline scrubbed across its scroll window (with
 * black gaps between windows so two are never on screen together). Discrete
 * flourishes (lightning, thunder, shake, whoosh) fire when the scrub crosses
 * their beats.
 */
export default function Prophecy() {
  const reducedMotion = usePrefersReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const shakeRef = useRef<HTMLDivElement | null>(null);
  const cameraRef = useRef<HTMLDivElement | null>(null);
  const atmoRef = useRef<HTMLDivElement | null>(null);
  const lightningRef = useRef<LightningHandle | null>(null);

  const lastPRef = useRef(0);
  const firedRef = useRef<Record<string, boolean>>({});

  useIsomorphicLayoutEffect(() => {
    if (!mounted) return;

    const ctx = gsap.context(() => {
      // Build a distinct, paused reveal timeline per title.
      const build = (t: ProphecyTitle) => {
        const sel = (s: string) => `#ptitle-${t.id} ${s}`;
        const chars = sel(".ptitle__char");
        const text = sel(".ptitle__text");
        const tl = gsap.timeline({ paused: true });

        if (t.variant === "emerge") {
          const vlight = sel(".ptitle-vlight");
          tl.set(chars, { autoAlpha: 0, filter: "blur(26px)", yPercent: 55, scale: 1.35 });
          tl.set(vlight, { autoAlpha: 0, scale: 0.4 });
          tl.to(vlight, { autoAlpha: 0.85, scale: 1.1, ease: "power2.out", duration: 0.25 }, 0);
          tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", yPercent: 0, scale: 1, ease: "power2.out", duration: 0.4, stagger: { amount: 0.32 } }, 0.05);
          tl.to(text, { scale: 1.06, ease: "none", duration: 0.62 }, 0.05);
          tl.to(vlight, { autoAlpha: 0.3, duration: 0.3 }, 0.4);
          tl.to(chars, { autoAlpha: 0, filter: "blur(14px)", yPercent: -28, ease: "power2.in", duration: 0.28, stagger: { amount: 0.12 } }, 0.72);
          tl.to(vlight, { autoAlpha: 0, duration: 0.2 }, 0.76);
        } else if (t.variant === "lightning") {
          const fog = sel(".ptitle-fogroll");
          tl.set(chars, { autoAlpha: 0, filter: "blur(7px)", scale: 1.08 });
          tl.set(fog, { autoAlpha: 0, xPercent: -35 });
          tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, ease: "power1.out", duration: 0.14, stagger: { amount: 0.07 } }, 0.05);
          tl.to(fog, { autoAlpha: 0.85, xPercent: 12, ease: "power1.out", duration: 0.5 }, 0.06);
          tl.to(text, { scale: 1.03, ease: "none", duration: 0.6 }, 0.06);
          tl.to(chars, { autoAlpha: 0, filter: "blur(10px)", yPercent: -16, ease: "power2.in", duration: 0.24, stagger: { amount: 0.1 } }, 0.72);
          tl.to(fog, { autoAlpha: 0, duration: 0.22 }, 0.76);
        } else if (t.variant === "dust") {
          const flare = sel(".ptitle-flare");
          const sweep = sel(".ptitle__sweep");
          tl.set(chars, { autoAlpha: 0, filter: "blur(16px)", scale: 0.55, xPercent: () => rand(-45, 45), yPercent: () => rand(-35, 35) });
          tl.set(flare, { autoAlpha: 0, xPercent: -120 });
          tl.set(sweep, { autoAlpha: 0 });
          tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, xPercent: 0, yPercent: 0, ease: "power2.out", duration: 0.42, stagger: { amount: 0.36, from: "random" } }, 0.05);
          tl.fromTo(flare, { xPercent: -120, autoAlpha: 0 }, { xPercent: 120, autoAlpha: 0.85, ease: "sine.inOut", duration: 0.4, yoyo: true, repeat: 1 }, 0.22);
          tl.to(sweep, { autoAlpha: 1, duration: 0.2 }, 0.4);
          tl.to(chars, { autoAlpha: 0, filter: "blur(12px)", scale: 1.08, ease: "power2.in", duration: 0.26, stagger: { amount: 0.14, from: "random" } }, 0.72);
          tl.to([flare, sweep], { autoAlpha: 0, duration: 0.2 }, 0.76);
        } else {
          // thunder — most dramatic, long hold
          const smoke = sel(".ptitle-smoke");
          tl.set(chars, { autoAlpha: 0, filter: "blur(22px)", scale: 1.16 });
          tl.set(smoke, { autoAlpha: 0, scale: 0.6 });
          tl.to(smoke, { autoAlpha: 0.9, scale: 1.3, ease: "power1.out", duration: 0.4 }, 0.02);
          tl.to(chars, { autoAlpha: 1, filter: "blur(0px)", scale: 1, ease: "power2.out", duration: 0.45, stagger: { amount: 0.22 } }, 0.14);
          tl.to(text, { scale: 1.05, ease: "none", duration: 0.7 }, 0.14);
          tl.to(smoke, { autoAlpha: 0.3, scale: 1.55, ease: "none", duration: 0.45 }, 0.42);
          tl.to(chars, { autoAlpha: 0, filter: "blur(16px)", ease: "power2.in", duration: 0.2 }, 0.9);
          tl.to(smoke, { autoAlpha: 0, duration: 0.18 }, 0.92);
        }
        return tl;
      };

      const timelines = PROPHECY_TITLES.map(build);

      // Impact shake (title 4 thunder).
      const shake = (amp: number) => {
        const el = shakeRef.current;
        if (!el || reducedMotion) return;
        const tl = gsap.timeline();
        for (let i = 0; i < 5; i += 1) {
          tl.to(el, { x: rand(-amp, amp), y: rand(-amp, amp), rotation: rand(-amp, amp) * 0.04, duration: 0.05, ease: "none" });
        }
        tl.to(el, { x: 0, y: 0, rotation: 0, duration: 0.35, ease: "power2.out" });
      };

      // Discrete beats along the scroll.
      const T = PROPHECY_TITLES;
      const events: { key: string; at: number; fn: () => void }[] = [
        { key: "w0", at: T[0].window[0], fn: () => audioBus.enabled && audioBus.whoosh() },
        { key: "w1", at: T[1].window[0], fn: () => audioBus.enabled && audioBus.whoosh() },
        { key: "b1", at: T[1].beat, fn: () => { if (!reducedMotion) lightningRef.current?.strike(); if (audioBus.enabled) audioBus.thunder(0.9); } },
        { key: "w2", at: T[2].window[0], fn: () => audioBus.enabled && audioBus.whoosh() },
        { key: "b2", at: T[2].beat, fn: () => { if (audioBus.enabled) audioBus.thunder(0.45); } },
        { key: "w3", at: T[3].window[0], fn: () => audioBus.enabled && audioBus.whoosh() },
        { key: "b3", at: T[3].beat, fn: () => { if (!reducedMotion) { lightningRef.current?.strike(); shake(16); } if (audioBus.enabled) audioBus.thunder(1); } },
      ];

      const detectBeats = (p: number) => {
        const last = lastPRef.current;
        for (const e of events) {
          if (last < e.at && p >= e.at && !firedRef.current[e.key]) {
            firedRef.current[e.key] = true;
            e.fn();
          }
          if (last >= e.at && p < e.at) firedRef.current[e.key] = false;
        }
        lastPRef.current = p;
      };

      // Master scrub — maps scroll to each title's local timeline + camera.
      ScrollTrigger.create({
        trigger: scrollRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const p = self.progress;
          T.forEach((t, i) => timelines[i].progress(seg(p, t.window[0], t.window[1])));
          if (cameraRef.current) cameraRef.current.style.transform = `scale(${(1 + p * 0.045).toFixed(4)})`;
          detectBeats(p);
        },
      });

      // Sacred ambience while the chapter is in view (no-op if sound is off).
      ScrollTrigger.create({
        trigger: scrollRef.current,
        start: "top bottom",
        end: "bottom top",
        onToggle: (self) => {
          if (self.isActive) audioBus.startAmbience();
          else audioBus.stopAmbience();
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, rootRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mounted, reducedMotion]);

  return (
    <div ref={rootRef} className="prophecy-root">
      <div
        ref={scrollRef}
        className="prophecy-scroll"
        style={{ height: `${PROPHECY_SCROLL_VH}vh` }}
      >
        <div className="prophecy-stage">
          <div ref={shakeRef} className="prophecy-shake">
            <div ref={cameraRef} className="prophecy-camera">
              <ProphecyAtmosphere ref={atmoRef} className="prophecy-atmosphere" animate={!reducedMotion} />
              <LightningLayer ref={lightningRef} className="prophecy-lightning" />
              {PROPHECY_TITLES.map((t) => (
                <TitleScene key={t.id} id={t.id} text={t.text} variant={t.variant} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
