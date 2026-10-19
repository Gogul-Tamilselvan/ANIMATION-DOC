# Hero — original sequence

ID: fx-4a67edbe29ea

## Visual preview
[Open the original live scene](/p/-paradise-main/). Trigger: Scroll position; reversible where the source maps progress. Target: [data-cue]. Status: computed state change observed.

## Description
AUTOPLAY. The opening plays itself and THE VIDEO IS THE CLOCK: it plays  natively and continuously (never seeked — seeking is what stutters), and  progress p is read back from video.currentTime (AUTOPLAY in  content/film.js). No player chrome: just the film and its titles.  The notes below describe the original scroll-driven design; everything  downstream of `p` (cues, curtain, letterbox) is unchanged.  HOW THE SCROLL → FILM TIMELINE WORKS (original design)   1. The hero is a tall track (8 screens desktop / 7 mobile) with a sticky,     full-viewport stage inside. Native scroll moves through the track; the     stage never moves. Native scroll means native touch, momentum, keyboard     and accessibility all keep working — nothing is hijacked.   2. Every frame (one requestAnimationFrame loop for the whole hero):        target  = scrollY within the track / scrollable length      (0 → 1)       p      += (target − p) · (1 − e^(−k·dt))                  ← damping      `p` is a critically-damped follower of the real scroll position.     Wheel "notches" and trackpad jitter get absorbed into one continuous     glide; it is frame-rate independent (same feel at 60 and 120 Hz).   3. The film time is NOT p × duration. It is looked up through SCRUB_MAP     (content/film.js), an edit-decision-list that decides how much scroll     each part of the reel gets: darkness first, the world at pace, and a     long, slow final reveal.        videoTime = piecewise(SCRUB_MAP, p)   4. VideoController.seek(videoTime) snaps to the nearest frame and only     issues a new seek once the previous one has landed — the decoder never     falls behind, so scrubbing stays locked to your finger.   5. Everything else — curtain, letterbox, text cues, light leaks, HUD —     is a pure function of `p` (and of videoTime for cut-synced effects),     written as CSS custom properties. Scroll up, and it all runs backwards.

Record type: motion / transition. Category: Typography / Text & typography.

## Original source and attribution
[-paradise-main/src/components/Hero.jsx:1](../source-references/-paradise-main/src/components/Hero.jsx) (through line 363). Original project metadata and licensing files are retained in source-references/-paradise-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, requestAnimationFrame, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/-paradise-main/ on the library server. To reuse the exact scene in another site, copy public/projects/-paradise-main, source-references/-paradise-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "next": "16.3.6",
  "react": "19.3.0",
  "react-dom": "19.3.0"
}
```

## Animation breakdown
1. AUTOPLAY. The opening plays itself and THE VIDEO IS THE CLOCK: it plays  natively and continuously (never seeked — seeking is what stutters), and  progress p is read back from video.currentTime (AUTOPLAY in  content/film.js). No player chrome: just the film and its titles.  The notes below describe the original scroll-driven design; everything  downstream of `p` (cues, curtain, letterbox) is unchanged.  HOW THE SCROLL → FILM TIMELINE WORKS (original design)   1. The hero is a tall track (8 screens desktop / 7 mobile) with a sticky,     full-viewport stage inside. Native scroll moves through the track; the     stage never moves. Native scroll means native touch, momentum, keyboard     and accessibility all keep working — nothing is hijacked.   2. Every frame (one requestAnimationFrame loop for the whole hero):        target  = scrollY within the track / scrollable length      (0 → 1)       p      += (target − p) · (1 − e^(−k·dt))                  ← damping      `p` is a critically-damped follower of the real scroll position.     Wheel "notches" and trackpad jitter get absorbed into one continuous     glide; it is frame-rate independent (same feel at 60 and 120 Hz).   3. The film time is NOT p × duration. It is looked up through SCRUB_MAP     (content/film.js), an edit-decision-list that decides how much scroll     each part of the reel gets: darkness first, the world at pace, and a     long, slow final reveal.        videoTime = piecewise(SCRUB_MAP, p)   4. VideoController.seek(videoTime) snaps to the nearest frame and only     issues a new seek once the previous one has landed — the decoder never     falls behind, so scrubbing stays locked to your finger.   5. Everything else — curtain, letterbox, text cues, light leaks, HUD —     is a pure function of `p` (and of videoTime for cut-synced effects),     written as CSS custom properties. Scroll up, and it all runs backwards.
2. const S = {

Source conditions: []
Related files: src/components/Atmosphere.jsx, src/components/CinematicText.jsx, src/components/CinematicText.module.css, src/components/Hero.module.css, src/components/LoadingState.jsx, src/components/LoadingState.module.css, src/components/site/CubeHero.module.css, src/components/VideoController.jsx, src/content/film.js, src/lib/timeline.js

## Reusable implementation
[Context player](../animations/typography/fx-4a67edbe29ea/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-4a67edbe29ea/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
"use client";

import { memo, useCallback, useEffect, useRef, useState } from "react";
import { AUTOPLAY, CUES, CURTAIN, LETTERBOX, SCRUB_MAP, SHOTS, UI_WINDOWS } from "@/content/film";
import {
  clamp,
  cue,
  cutFlash,
  damp,
  easeInOutCubic,
  easeOutExpo,
  lerp,
  piecewise,
  shotAt,
  smoothstep,
  windows,
} from "@/lib/timeline";
import VideoController from "./VideoController";
import Atmosphere from "./Atmosphere";
import CinematicText from "./CinematicText";
import LoadingState from "./LoadingState";
import styles from "./Hero.module.css";

/*
 * ════════════════════════════════════════════════════════════════════════════
 *  AUTOPLAY. The opening plays itself and THE VIDEO IS THE CLOCK: it plays
 *  natively and continuously (never seeked — seeking is what stutters), and
 *  progress p is read back from video.currentTime (AUTOPLAY in
 *  content/film.js). No player chrome: just the film and its titles.
 *  The notes below describe the original scroll-driven design; everything
 *  downstream of `p` (cues, curtain, letterbox) is unchanged.
 * ════════════════════════════════════════════════════════════════════════════
 *  HOW THE SCROLL → FILM TIMELINE WORKS (original design)
 * ════════════════════════════════════════════════════════════════════════════
 *
 *  1. The hero is a tall track (8 screens desktop / 7 mobile) with a sticky,
 *     full-viewport stage inside. Native scroll moves through the track; the
 *     stage never moves. Native scroll means native touch, momentum, keyboard
 *     and accessibility all keep working — nothing is hijacked.
 *
 *  2. Every frame (one requestAnimationFrame loop for the whole hero):
 *
 *       target  = scrollY within the track / scrollable length      (0 → 1)
 *       p      += (target − p) · (1 − e^(−k·dt))                  ← damping
 *
 *     `p` is a critically-damped follower of the real scroll position.
 *     Wheel "notches" and trackpad jitter get absorbed into one continuous
 *     glide; it is frame-rate independent (same feel at 60 and 120 Hz).
 *
 *  3. The film time is NOT p × duration. It is looked up through SCRUB_MAP
 *     (content/film.js), an edit-decision-list that decides how much scroll
 *     each part of the reel gets: darkness first, the world at pace, and a
 *     long, slow final reveal.
 *
 *       videoTime = piecewise(SCRUB_MAP, p)
 *
 *  4. VideoController.seek(videoTime) snaps to the nearest frame and only
 *     issues a new seek once the previous one has landed — the decoder never
 *     falls behind, so scrubbing stays locked to your finger.
 *
 *  5. Everything else — curtain, letterbox, text cues, light leaks, HUD —
 *     is a pure function of `p` (and of videoTime for cut-synced effects),
 *     written as CSS custom properties. Scroll up, and it all runs backwards.
 * ════════════════════════════════════════════════════════════════════════════
 */

const StaticText = memo(CinematicText);

export default function Hero() {
  const trackRef = useRef(null);
  const stageRef = useRef(null);
  const videoInnerRef = useRef(null);
  const video = useRef(null);
  const atmosphere = useRef(null);

  const [load, setLoad] = useState(0);
  const [ready, setReady] = useState(false);
  const readyRef = useRef(false); // engine reads this; never restarts the loop
  const liveAt = useRef(0); // timestamp when the room went dark → intro starts

  const onProgress = useCallback((x) => {
    setLoad((prev) => (Math.round(x * 100) !== Math.round(prev * 100) ? x : prev));
  }, []);

  const onReady = useCallback(() => {
    setLoad(1);
    // Let the loader's exit breathe, then unlock the room.
    window.setTimeout(() => {
      readyRef.current = true;
      liveAt.current = performance.now() + 1100;
      setReady(true);
      document.documentElement.classList.remove("is-loading");
    }, 500);
  }, []);

  /* ── Always start at the top of the reel ──────────────────────────────── */
  useEffect(() => {
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    if (!readyRef.current) document.documentElement.classList.add("is-loading");
    return () => document.documentElement.classList.remove("is-loading");
  }, []);

  /* ── The engine ───────────────────────────────────────────────────────── */
  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    const inner = videoInnerRef.current;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = matchMedia("(pointer: fine)").matches;

    const cueEls = [...stage.querySelectorAll("[data-cue]")].map((el) => ({
      el,
      name: el.dataset.cue,
      win: CUES[el.dataset.cue],
      last: { v: "", d: "", t: "", on: false, live: false },
    }));

    const S = {
      top: 0,
      range: 1,
      p: 0,
      vel: 0,
      mx: 0,
      my: 0,
      tmx: 0,
      tmy: 0,
      shot: -1,
      vars: {},
      uiOn: false,
      last: performance.now(),
      visible: true,
      started: false, // the film has begun playing
      ended: false, // …and reached its last frame
      pre: 0, // s of darkness pre-roll
      post: 0, // s settling into the end card
    };

    // The reel only runs while it is on screen.
    const io = new IntersectionObserver(([e]) => {
      S.visible = e.isIntersecting;
      if (!S.visible) video.current?.pause();
    });
    io.observe(track);
    const onReplay = () => {
      Object.assign(S, { started: false, ended: false, pre: 0, post: 0 });
      const el = video.current?.element;
      if (el) {
        el.pause();
        el.currentTime = 0;
      }
    };
    window.addEventListener("paradise:replay", onReplay);

    // Write a custom property only if it actually changed (avoids style work).
    const setVar = (name, value) => {
      const s = value.toFixed(4);
      if (S.vars[name] !== s) {
        S.vars[name] = s;
        stage.style.setProperty(name, s);
      }
    };

    const measure = () => {
      S.top = track.getBoundingClientRect().top + window.scrollY;
      S.range = Math.max(1, track.offsetHeight - stage.offsetHeight);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(track);
    window.addEventListener("resize", measure);

    const onPointer = (e) => {
      if (e.pointerType !== "mouse") return;
      S.tmx = (e.clientX / window.innerWidth) * 2 - 1;
      S.tmy = (e.clientY / window.innerHeight) * 2 - 1;
    };
    if (fine && !reduce) window.addEventListener("pointermove", onPointer, { passive: true });

    let raf = 0;
    const frame = (now) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, Math.max(0.001, (now - S.last) / 1000));
      S.last = now;

      // ── 1. The video is the clock ──────────────────────────────────────
      const ready = readyRef.current;
      const el = video.current?.element;
      const running = ready && S.visible && !document.hidden && !!el;
      if (!running && el && !el.paused) el.pause();
      let p;
      if (!S.started) {
        // Darkness: the first line surfaces, the slit holds a beat…
        if (running && now > liveAt.current + AUTOPLAY.delay * 1000) S.pre += dt;
        p = SCRUB_MAP[1][0] * clamp(S.pre / AUTOPLAY.darkness);
        if (S.pre >= AUTOPLAY.darkness) {
          S.started = true;
          el.playbackRate = 1;
          el.play().catch(() => {});
        }
      } else if (!S.ended) {
        // …then the film plays straight through, natively.
        if (running && el.paused) el.play().catch(() => {});
        const rate = el.currentTime >= AUTOPLAY.slowFrom ? AUTOPLAY.slowRate : 1;
        if (el.playbackRate !== rate) el.playbackRate = rate;
        p = progressAt(el.currentTime);
        if (el.ended) S.ended = true;
      } else {
        // Settle into the end card on the last frame.
        if (running) S.post += dt;
        p = lerp(SCRUB_MAP[SCRUB_MAP.length - 2][0], 1, clamp(S.post / AUTOPLAY.endHold));
      }
      const prev = S.p;
      S.p = p;
      S.vel = lerp(S.vel, (p - prev) / dt, damp(8, dt));

      S.mx = lerp(S.mx, S.tmx, damp(2.4, dt));
      S.my = lerp(S.my, S.tmy, damp(2.4, dt));

      // ── 2. Film time (read, never written) ─────────────────────────────
      const t = S.started ? el.currentTime : 0;

      // Intelligent crop: re-centre on each shot's subject (matters when
      // the screen is narrower than the footage, i.e. phones).
      const shot = shotAt(SHOTS, t);
      if (shot !== S.shot) {
        S.shot = shot;
        const el = video.current?.element;
        if (el) el.style.objectPosition = `${SHOTS[shot].fx * 100}% ${SHOTS[shot].fy * 100}%`;
      }

      // Slow dolly-in within every shot; resets invisibly on the cut.
      const s0 = SHOTS[shot].t;
      const s1 = SHOTS[shot + 1]?.t ?? 11.9;
      const within = clamp((t - s0) / (s1 - s0));
      const dolly = shot === SHOTS.length - 1 ? 0.08 : 0.035;
      const scale = 1.035 + within * dolly;
      inner.style.transform = `translate3d(${(S.mx * 3).toFixed(2)}px, ${(S.my * 2).toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;

      // ── 3. Stage state ─────────────────────────────────────────────────
      const introT = ready ? clamp((now - liveAt.current) / 2600) : 0;
      const curtain = easeInOutCubic(clamp((p - CURTAIN[0]) / (CURTAIN[1] - CURTAIN[0])));
      const lb = piecewise(LETTERBOX, p);
      const ui = windows(p, UI_WINDOWS) * (ready ? 1 : 0);
      const end = cue(p, CUES.end).v;

      setVar("--c", lerp(0.004, 1, curtain) * smoothstep(0, 1, introT));
      setVar("--slit", (1 - curtain) * smoothstep(0.2, 1, introT));
      setVar("--lb", lb);
      setVar("--ui", ui);
      setVar("--end", end);
      setVar("--hint", 0); // it plays itself — nothing to scroll here
      setVar("--leak", cutFlash(SHOTS, t) * curtain * 0.8);
      setVar("--ca", reduce ? 0 : clamp(Math.abs(S.vel) * 14, 0, 2.6));
      setVar("--mx", S.mx);
      setVar("--my", S.my);

      const onNow = ui > 0.5;
      if (onNow !== S.uiOn) {
        S.uiOn = onNow;
        stage.dataset.ui = onNow ? "on" : "off";
      }

      // ── 4. Typography cues ─────────────────────────────────────────────
      let shade = 0;
      for (const c of cueEls) {
        let { v, dir } = cue(p, c.win);
        let t01 = clamp((p - c.win[0]) / (c.win[3] - c.win[0]));
        if (c.name === "intro") {
          // The first line is timed, not scrolled: it surfaces on its own
          // once the room is dark, then belongs to the scroll.
          const surface = introT > 0 ? easeOutExpo(introT) : 0;
          if (surface < v) dir = -1;
          v = Math.min(v, surface);
          t01 = clamp(introT * 0.35 + (p / c.win[3]) * 0.65);
        }
        if (c.name === "title" || c.name === "end") shade = Math.max(shade, v);
        writeCue(c, v, dir, t01);
      }
      setVar("--shade", shade * (1 - lb * 0.6));

      // ── 5. Instruments ─────────────────────────────────────────────────
      atmosphere.current?.render(dt, {
        mx: S.mx,
        my: S.my,
        vel: S.vel,
        // Dust is strongest in the dark and in the fire.
        dust: (ready ? 1 : 0.4) * lerp(1, 0.55, curtain) + lb * 0.25,
        haze: lerp(1, 0.25, curtain) + lb * 0.35,
      });
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("paradise:replay", onReplay);
      io.disconnect();
    };
  }, []);

  return (
    <section ref={trackRef} className={styles.hero} id="top" aria-label="Paradise — film introduction">
      <div ref={stageRef} className={styles.stage}>
        <div className={styles.videoLayer}>
          <div ref={videoInnerRef} className={styles.videoInner}>
            <VideoController ref={video} onProgress={onProgress} onReady={onReady} />
          </div>
        </div>
        <div className={styles.slit} aria-hidden="true" />
        <Atmosphere ref={atmosphere} />
        <div className={styles.leak} aria-hidden="true" />
        <div className={styles.shade} aria-hidden="true" />

        <div className={styles.frame}>
          <div className={`${styles.bar} ${styles.barTop}`} aria-hidden="true" />
          <div className={`${styles.bar} ${styles.barBottom}`} aria-hidden="true" />
          <StaticText />
        </div>

        <div className={styles.grain} aria-hidden="true" />
      </div>

      <LoadingState progress={load} done={ready || load >= 1} />
    </section>
  );
}

/** Timeline progress at video second t — SCRUB_MAP read backwards. */
function progressAt(t) {
  for (let i = 1; i < SCRUB_MAP.length; i++) {
    const [p0, t0] = SCRUB_MAP[i - 1];
    const [p1, t1] = SCRUB_MAP[i];
    if (t1 > t0 && t <= t1) return p0 + ((t - t0) / (t1 - t0)) * (p1 - p0);
  }
  return SCRUB_MAP[SCRUB_MAP.length - 2][0];
}

/** Push a cue's state to the DOM, touching only what changed. */
function writeCue(c, v, dir, t) {
  const { el, last } = c;
  const on = v > 0.001;
  if (on !== last.on) {
    last.on = on;
    el.style.visibility = on ? "visible" : "hidden";
  }
  if (!on) return;
  const live = v > 0.6;
  if (live !== last.live) {
    last.live = live;
    if (live) el.dataset.live = "";
    else delete el.dataset.live;
  }
  const vs = v.toFixed(4);
  if (vs !== last.v) el.style.setProperty("--v", (last.v = vs));
  const ds = String(dir);
  if (ds !== last.d) el.style.setProperty("--d", (last.d = ds));
  const ts = t.toFixed(4);
  if (ts !== last.t) el.style.setProperty("--t", (last.t = ts));
}

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-4a67edbe29ea/SKILL.md).
