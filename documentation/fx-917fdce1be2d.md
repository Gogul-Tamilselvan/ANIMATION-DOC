# Design Stack — original sequence

ID: fx-917fdce1be2d

## Visual preview
[Open the original live scene](/p/-Gireesh-Portfolio-master/). Trigger: Pointer interaction; see the original event handlers. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
MY DESIGN STACK — full-viewport spiral orbit  Engine rebuilt from the Archimedean-spiral reference. Kept:   · Archimedean path (radius falls linearly with angle → evenly spaced arms)   · arc-length reparameterization — a lookup table inverts cumulative arc     length so equal steps along the PATH give equal visual gaps. Without it,     cards bunch up near the center.   · continuous delta-time advance, tangent-derived rotation, fade at both     ends of the path, scale attenuation toward the center, depth ordering.  Adapted for this portfolio:   · The path is an ELLIPSE matched to the viewport, not a circle. A circular     spiral on a 16:9 screen can only be as wide as the screen is tall, which     leaves the sides empty; the ellipse fills all four edges. The arc-length     table is rebuilt whenever the aspect ratio changes, so spacing stays     visually even under that anisotropic scaling.   · Rotation is applied as a BANK taken straight from the tangent vector     (lean ∝ dy/|d|). Aligning cards to the raw tangent would flip half the     labels upside down; this keeps the lean-into-the-curve read with every     name upright, and is continuous so it never jumps at angle wrap.   · DOM, not canvas — glassmorphism, per-card hover and screen-reader access     are impossible on canvas. 23 nodes, transform + opacity only (~0.15ms of     scripting per frame), driven by the shared gsap ticker and gated by an     IntersectionObserver so it stops when off screen.

Record type: motion / transition. Category: 3D & perspective / Cards & spatial layouts.

## Original source and attribution
[-Gireesh-Portfolio-master/components/sections/Stack/DesignStack.tsx:1](../source-references/-Gireesh-Portfolio-master/components/sections/Stack/DesignStack.tsx) (through line 310). Original project metadata and licensing files are retained in source-references/-Gireesh-Portfolio-master. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/-Gireesh-Portfolio-master/ on the library server. To reuse the exact scene in another site, copy public/projects/-Gireesh-Portfolio-master, source-references/-Gireesh-Portfolio-master, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.26",
  "next": "16.3.0",
  "react": "19.2.8",
  "react-dom": "19.2.8",
  "three": "^0.185.1"
}
```

## Animation breakdown
1. MY DESIGN STACK — full-viewport spiral orbit  Engine rebuilt from the Archimedean-spiral reference. Kept:   · Archimedean path (radius falls linearly with angle → evenly spaced arms)   · arc-length reparameterization — a lookup table inverts cumulative arc     length so equal steps along the PATH give equal visual gaps. Without it,     cards bunch up near the center.   · continuous delta-time advance, tangent-derived rotation, fade at both     ends of the path, scale attenuation toward the center, depth ordering.  Adapted for this portfolio:   · The path is an ELLIPSE matched to the viewport, not a circle. A circular     spiral on a 16:9 screen can only be as wide as the screen is tall, which     leaves the sides empty; the ellipse fills all four edges. The arc-length     table is rebuilt whenever the aspect ratio changes, so spacing stays     visually even under that anisotropic scaling.   · Rotation is applied as a BANK taken straight from the tangent vector     (lean ∝ dy/|d|). Aligning cards to the raw tangent would flip half the     labels upside down; this keeps the lean-into-the-curve read with every     name upright, and is continuous so it never jumps at angle wrap.   · DOM, not canvas — glassmorphism, per-card hover and screen-reader access     are impossible on canvas. 23 nodes, transform + opacity only (~0.15ms of     scripting per frame), driven by the shared gsap ticker and gated by an     IntersectionObserver so it stops when off screen.
2. const TWO_PI = Math.PI * 2;
3. const TURNS = 1.9;
4. const PHASE = -Math.PI * 0.5;
5. const INNER_WIDE = 0.4;
6. const INNER_COMPACT = 0.62;
7. const SPEED = 0.021; /* path fractions per second (~48s per full traverse) */
8. const HOVER_SLOW = 0.16;
9. const FADE_IN = 0.09;
10. const FADE_OUT = 0.3;
11. const SCALE_POW = 0.5;
12. const LEAN_MAX = 11; /* degrees */
13. const M = 1000;
14. const K = 1024;
15. const N = cards.length;

Source conditions: []
Related files: components/sections/Stack/DesignStack.module.css

## Reusable implementation
[Context player](../animations/3d-perspective/fx-917fdce1be2d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-917fdce1be2d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

/*
 * MY DESIGN STACK — full-viewport spiral orbit
 *
 * Engine rebuilt from the Archimedean-spiral reference. Kept:
 *   · Archimedean path (radius falls linearly with angle → evenly spaced arms)
 *   · arc-length reparameterization — a lookup table inverts cumulative arc
 *     length so equal steps along the PATH give equal visual gaps. Without it,
 *     cards bunch up near the center.
 *   · continuous delta-time advance, tangent-derived rotation, fade at both
 *     ends of the path, scale attenuation toward the center, depth ordering.
 *
 * Adapted for this portfolio:
 *   · The path is an ELLIPSE matched to the viewport, not a circle. A circular
 *     spiral on a 16:9 screen can only be as wide as the screen is tall, which
 *     leaves the sides empty; the ellipse fills all four edges. The arc-length
 *     table is rebuilt whenever the aspect ratio changes, so spacing stays
 *     visually even under that anisotropic scaling.
 *   · Rotation is applied as a BANK taken straight from the tangent vector
 *     (lean ∝ dy/|d|). Aligning cards to the raw tangent would flip half the
 *     labels upside down; this keeps the lean-into-the-curve read with every
 *     name upright, and is continuous so it never jumps at angle wrap.
 *   · DOM, not canvas — glassmorphism, per-card hover and screen-reader access
 *     are impossible on canvas. 23 nodes, transform + opacity only (~0.15ms of
 *     scripting per frame), driven by the shared gsap ticker and gated by an
 *     IntersectionObserver so it stops when off screen.
 */

import { useEffect, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { TOOLS } from "@/content/stack";
import styles from "./DesignStack.module.css";
import { useLang } from "@/lib/i18n";

const TWO_PI = Math.PI * 2;

/* path shape */
const TURNS = 1.9;
const PHASE = -Math.PI * 0.5;
/* innermost radius as a fraction of the outer one — the clean disc the
   stationary center content lives in. Larger on narrow screens, where the
   text takes up proportionally more of the width. */
const INNER_WIDE = 0.4;
const INNER_COMPACT = 0.62;

/* motion */
const SPEED = 0.021; /* path fractions per second (~48s per full traverse) */
const HOVER_SLOW = 0.16;

/* appearance along the path */
const FADE_IN = 0.09;
const FADE_OUT = 0.3;
const SCALE_POW = 0.5;
const LEAN_MAX = 11; /* degrees */

/* ---------- arc-length reparameterization ----------
   Built in units of Rx, for a given ratio = Ry/Rx and inner radius, so the
   table measures true on-screen distance. Cached; rebuilt only when the
   viewport's aspect ratio changes meaningfully. */
const M = 1000;
const K = 1024;

type Table = { nForArc: Float32Array; ratio: number; inner: number };

function buildArcTable(ratio: number, inner: number): Table {
  const point = (n: number) => {
    const a = n * TURNS * TWO_PI + PHASE;
    const r = 1 - n * (1 - inner);
    return { x: r * Math.cos(a), y: -r * Math.sin(a) * ratio };
  };

  const cum = new Float32Array(M + 1);
  let prev = point(0);
  for (let k = 1; k <= M; k++) {
    const p = point(k / M);
    cum[k] = cum[k - 1] + Math.hypot(p.x - prev.x, p.y - prev.y);
    prev = p;
  }
  const total = cum[M] || 1;

  const nForArc = new Float32Array(K + 1);
  let j = 0;
  for (let a = 0; a <= K; a++) {
    const target = (a / K) * total;
    while (j < M && cum[j + 1] < target) j++;
    const seg = cum[j + 1] - cum[j];
    nForArc[a] = (j + (seg > 0 ? (target - cum[j]) / seg : 0)) / M;
  }
  return { nForArc, ratio, inner };
}

export default function DesignStack() {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const stageEl = stage.current;
    const rootEl = root.current;
    if (!stageEl || !rootEl) return;

    const cards = Array.from(stageEl.querySelectorAll<HTMLElement>(`.${styles.card}`));
    const N = cards.length;
    if (!N) return;

    const compactMQ = window.matchMedia("(max-width: 700px)");

    let Rx = 0;
    let Ry = 0;
    let inner = INNER_WIDE;
    let table = buildArcTable(1, INNER_WIDE);

    const measure = () => {
      const w = stageEl.clientWidth;
      const h = stageEl.clientHeight;
      const compact = compactMQ.matches;

      inner = compact ? INNER_COMPACT : INNER_WIDE;
      /* the outer ring reaches every edge; on very narrow screens it is
         allowed to overflow horizontally so the orbit still clears the text */
      Rx = compact ? Math.max(0.5 * w, 236) : 0.5 * w;
      Ry = 0.5 * h;

      const ratio = Ry / Rx;
      if (
        Math.abs(ratio - table.ratio) / table.ratio > 0.02 ||
        inner !== table.inner
      ) {
        table = buildArcTable(ratio, inner);
      }

      const cardW = compact
        ? 52
        : gsap.utils.clamp(112, 168, Math.min(Rx, Ry) * 0.3);
      stageEl.style.setProperty("--card-w", `${cardW}px`);
    };

    /** arc fraction s ∈ [0,1) → spiral parameter n (interpolated; rounding
     *  would quantize the motion into visible steps) */
    const arcToN = (s: number) => {
      const x = Math.min(K, Math.max(0, s * K));
      const i = Math.floor(x);
      const a = table.nForArc[i];
      const b = table.nForArc[Math.min(i + 1, K)];
      return a + (b - a) * (x - i);
    };

    const at = (n: number) => {
      const ang = n * TURNS * TWO_PI + PHASE;
      const rFrac = 1 - n * (1 - inner);
      return { x: Rx * rFrac * Math.cos(ang), y: -Ry * rFrac * Math.sin(ang), rFrac };
    };

    const zSet = cards.map(() => -1);

    const place = (base: number) => {
      for (let i = 0; i < N; i++) {
        const s = (base + i / N) % 1;
        const n = arcToN(s);
        const p = at(n);

        /* fade at both ends of the path */
        let o = 1;
        if (s < FADE_IN) o = s / FADE_IN;
        else if (s > 1 - FADE_OUT) o = (1 - s) / FADE_OUT;
        o = Math.max(0, Math.min(1, o));

        /* smaller toward the center */
        const scale = Math.pow(p.rFrac, SCALE_POW);

        /* bank taken from the true tangent vector — continuous, always upright */
        const q = at(Math.min(n + 0.002, 1));
        const dx = q.x - p.x;
        const dy = q.y - p.y;
        const len = Math.hypot(dx, dy) || 1;
        const lean = LEAN_MAX * (dy / len);

        const el = cards[i];
        el.style.transform = `translate3d(${p.x.toFixed(2)}px, ${p.y.toFixed(
          2
        )}px, 0) rotate(${lean.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
        el.style.opacity = o.toFixed(3);

        const z = Math.round((1 - n) * 100);
        if (z !== zSet[i]) {
          el.style.zIndex = String(z);
          zSet[i] = z;
        }
      }
    };

    measure();

    if (prefersReducedMotion()) {
      place(0);
      return;
    }

    let base = 0;
    let speedMul = 1;
    let target = 1;

    const tick = (_t: number, dt: number) => {
      const f = Math.min(dt / 1000, 0.05);
      speedMul += (target - speedMul) * Math.min(f * 6, 1);
      base = (base + SPEED * speedMul * f) % 1;
      place(base);
    };

    /* the orbit eases down only while a CARD is hovered, so you can read the
       one you reached for; crossing empty stage does nothing */
    let hovered = 0;
    const onOver = (e: PointerEvent) => {
      if ((e.target as Element)?.closest?.(`.${styles.card}`)) {
        hovered++;
        target = HOVER_SLOW;
      }
    };
    const onOut = (e: PointerEvent) => {
      if ((e.target as Element)?.closest?.(`.${styles.card}`)) {
        hovered = Math.max(0, hovered - 1);
        if (!hovered) target = 1;
      }
    };
    stageEl.addEventListener("pointerover", onOver);
    stageEl.addEventListener("pointerout", onOut);

    const ro = new ResizeObserver(() => {
      measure();
      place(base);
    });
    ro.observe(stageEl);

    let running = false;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !running) {
          gsap.ticker.add(tick);
          running = true;
        } else if (!entry.isIntersecting && running) {
          gsap.ticker.remove(tick);
          running = false;
        }
      },
      { rootMargin: "120px" }
    );
    io.observe(rootEl);

    place(0);

    return () => {
      if (running) gsap.ticker.remove(tick);
      io.disconnect();
      ro.disconnect();
      stageEl.removeEventListener("pointerover", onOver);
      stageEl.removeEventListener("pointerout", onOut);
    };
  }, []);

  return (
    <section className={styles.section} id="stack" ref={root}>
      <div className={styles.glowA} aria-hidden="true" />
      <div className={styles.glowB} aria-hidden="true" />

      <div className={styles.stage} ref={stage}>
        {/* stationary focal point */}
        <div className={styles.center}>
          <p className={styles.eyebrow}>
            <span>03</span> {t("stack.eyebrow")}
          </p>
          <h2 className={styles.h2}>
            {t("stack.h2")} <em className={styles.serif}>{t("stack.h2Em")}</em>
          </h2>
          <p className={styles.lede}>
            {t("stack.lede")}
          </p>
          <p className={styles.count}>
            {TOOLS.length} {t("stack.count")} · <span>4</span> {t("stack.disciplines")}
          </p>
        </div>

        {/* orbiting cards — a real list, so screen readers get the full set */}
        <ul className={styles.orbit}>
          {TOOLS.map((t) => (
            <li className={styles.card} key={t.name}>
              <span className={styles.face}>
                <span className={styles.mark}>
                  {t.src ? (
                    <img src={t.src} alt="" aria-hidden="true" />
                  ) : (
                    <span
                      className={styles.mono}
                      style={{ color: t.color, background: `${t.color}14` }}
                      aria-hidden="true"
                    >
                      {t.mono}
                    </span>
                  )}
                </span>
                <span className={styles.name}>{t.name}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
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

Dynamic route requires parameters: app/work/[slug]/page.tsx
Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-917fdce1be2d/SKILL.md).
