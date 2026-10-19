# Gallery — original sequence

ID: fx-f25fe4c15acf

## Visual preview
[Open the original live scene](/p/-Gireesh-Portfolio-master/). Trigger: Pointer interaction; see the original event handlers. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
THE PEOPLE BEHIND THE WORK — DriftWall.  Built to the supplied DriftWall reference, in this portfolio's language:   columns 5 · tilt 16° · turn -14° · perspective 1200 · depth 120   speed 42px/s · direction up · variance 0.45 · parallax 0.6 · lift 64   fade 0.6 · radius 14 · roll 0 · pauseOnHover false · grayscale false  Two deliberate departures from the reference, both to keep Gireesh's own photographs intact:   · overlayColor #060010 → the portfolio's white ground, as instructed   · dim 0.55 → tiles are NOT darkened. Depth reads through scale, the     perspective itself and the soft edge mask, so every face stays bright.  Tiles keep each photograph's TRUE aspect ratio rather than the reference's fixed 200×132, so nothing is stretched and the column rhythm varies naturally — the "slight variation between tiles" comes from the pictures.  Columns wrap seamlessly: each column's content is rendered twice and the offset wraps at half its height. Motion is a calm autonomous drift plus a scroll contribution, so the wall is alive when still and responds as the page moves. Pointer adds the parallax lean.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[-Gireesh-Portfolio-master/components/sections/Gallery/Gallery.tsx:1](../source-references/-Gireesh-Portfolio-master/components/sections/Gallery/Gallery.tsx) (through line 245). Original project metadata and licensing files are retained in source-references/-Gireesh-Portfolio-master. No new license is granted for source, brands, fonts or media.

## Technology and setup
React, GSAP, ScrollTrigger, JavaScript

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
1. THE PEOPLE BEHIND THE WORK — DriftWall.  Built to the supplied DriftWall reference, in this portfolio's language:   columns 5 · tilt 16° · turn -14° · perspective 1200 · depth 120   speed 42px/s · direction up · variance 0.45 · parallax 0.6 · lift 64   fade 0.6 · radius 14 · roll 0 · pauseOnHover false · grayscale false  Two deliberate departures from the reference, both to keep Gireesh's own photographs intact:   · overlayColor #060010 → the portfolio's white ground, as instructed   · dim 0.55 → tiles are NOT darkened. Depth reads through scale, the     perspective itself and the soft edge mask, so every face stays bright.  Tiles keep each photograph's TRUE aspect ratio rather than the reference's fixed 200×132, so nothing is stretched and the column rhythm varies naturally — the "slight variation between tiles" comes from the pictures.  Columns wrap seamlessly: each column's content is rendered twice and the offset wraps at half its height. Motion is a calm autonomous drift plus a scroll contribution, so the wall is alive when still and responds as the page moves. Pointer adds the parallax lean.
2. const SPEED = 42; /* px/s base drift */
3. const VARIANCE = 0.45; /* per-column speed spread */
4. const PARALLAX = 0.6; /* pointer lean strength */
5. const LIFT = 64; /* px of scroll-driven travel added across the section */
6. const DIRECTION = -1; /* up */
7. const COLS_DESKTOP = 4;
8. const COLS_LAPTOP = 4;
9. const COLS_TABLET = 3;
10. const COLS_MOBILE = 2;
11. scrub: true,
12. const px = gsap.quickTo(wall, "x", { duration: 1.2, ease: "power3.out" });
13. const py = gsap.quickTo(wall, "y", { duration: 1.2, ease: "power3.out" });
14. duration: 0.9,
15. ease: EASE.outExpo,
16. stagger: 0.09,

Source conditions: []
Related files: components/sections/Gallery/Gallery.module.css

## Reusable implementation
[Context player](../animations/pointer-physics/fx-f25fe4c15acf/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-f25fe4c15acf/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
"use client";

/*
 * THE PEOPLE BEHIND THE WORK — DriftWall.
 *
 * Built to the supplied DriftWall reference, in this portfolio's language:
 *   columns 5 · tilt 16° · turn -14° · perspective 1200 · depth 120
 *   speed 42px/s · direction up · variance 0.45 · parallax 0.6 · lift 64
 *   fade 0.6 · radius 14 · roll 0 · pauseOnHover false · grayscale false
 *
 * Two deliberate departures from the reference, both to keep Gireesh's own
 * photographs intact:
 *   · overlayColor #060010 → the portfolio's white ground, as instructed
 *   · dim 0.55 → tiles are NOT darkened. Depth reads through scale, the
 *     perspective itself and the soft edge mask, so every face stays bright.
 *
 * Tiles keep each photograph's TRUE aspect ratio rather than the reference's
 * fixed 200×132, so nothing is stretched and the column rhythm varies
 * naturally — the "slight variation between tiles" comes from the pictures.
 *
 * Columns wrap seamlessly: each column's content is rendered twice and the
 * offset wraps at half its height. Motion is a calm autonomous drift plus a
 * scroll contribution, so the wall is alive when still and responds as the
 * page moves. Pointer adds the parallax lean.
 */

import { useEffect, useRef, useState } from "react";
import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from "@/lib/gsap";
import { sceneScrub } from "@/lib/scene";
import { FRAMES } from "@/content/gallery";
import { useLang } from "@/lib/i18n";
import styles from "./Gallery.module.css";

/* ---- DriftWall parameters (reference values) ---- */
const SPEED = 42; /* px/s base drift */
const VARIANCE = 0.45; /* per-column speed spread */
const PARALLAX = 0.6; /* pointer lean strength */
const LIFT = 64; /* px of scroll-driven travel added across the section */
const DIRECTION = -1; /* up */

/* Columns per breakpoint. Fewer than the reference's 5 on purpose: at 5 the
   tiles fell to ~220px wide, and these photographs deserve to be looked at.
   The wall thins out on small screens rather than shrinking to mush. */
const COLS_DESKTOP = 4;
const COLS_LAPTOP = 4;
const COLS_TABLET = 3;
const COLS_MOBILE = 2;

const colCount = (w: number) =>
  w >= 1400 ? COLS_DESKTOP : w >= 1100 ? COLS_LAPTOP : w >= 700 ? COLS_TABLET : COLS_MOBILE;

export default function Gallery() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();

  /* Columns are computed on the client so the count can follow the viewport.
     Round-robin keeps Gireesh's numbering: 1,2,3,4,5 across the first row,
     then 6,7,8… so the sequence reads left-to-right down the wall. */
  const [cols, setCols] = useState<number>(COLS_DESKTOP);

  useEffect(() => {
    const apply = () => setCols(colCount(window.innerWidth));
    apply();
    window.addEventListener("resize", apply);
    return () => window.removeEventListener("resize", apply);
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const colEls = gsap.utils.toArray<HTMLElement>(`.${styles.colInner}`);
    if (!colEls.length) return;

    /* per-column speed: alternating faster / slower, spread by VARIANCE */
    const speeds = colEls.map(
      (_, i) =>
        SPEED *
        (1 + (i % 2 === 0 ? 1 : -1) * VARIANCE * ((i + 1) / colEls.length)) *
        (i % 2 === 0 ? 1 : 0.84)
    );
    const offsets = colEls.map(() => 0);
    const halves = colEls.map((c) => Math.max(1, c.scrollHeight / 2));

    /* The wall is a flex child now, so `vh` no longer describes its height.
       Publish the measured height as --wall-h; tile sizing keys off it, which
       is what keeps every photograph whole inside the frame. */
    const view = el.querySelector<HTMLElement>(`.${styles.wallView}`);
    const measure = () => {
      if (view) el.style.setProperty("--wall-h", `${Math.round(view.clientHeight)}px`);
      colEls.forEach((c, i) => (halves[i] = Math.max(1, c.scrollHeight / 2)));
    };
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (view) ro.observe(view);
    measure();

    /* scroll adds to the drift as the wall passes through the viewport */
    let scrollPush = 0;

    const tick = (_t: number, dt: number) => {
      const f = Math.min(dt / 1000, 0.05);
      colEls.forEach((c, i) => {
        offsets[i] = (offsets[i] + speeds[i] * f) % halves[i];
        const total =
          (offsets[i] + scrollPush * (0.72 + (i % 3) * 0.24)) % halves[i];
        c.style.transform = `translate3d(0, ${(DIRECTION * total).toFixed(2)}px, 0)`;
      });
    };

    /* only animate while the wall is on screen */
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
      { rootMargin: "150px" }
    );
    io.observe(el);

    /* the Scene holds the wall on screen; this reads progress across its
       runway so the drift is driven by scroll while it is the active frame */
    const st = ScrollTrigger.create({
      ...sceneScrub(el),
      scrub: true,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        scrollPush = self.progress * LIFT * 8;
      },
    });

    /* Pointer parallax — the whole wall leans. Mouse only: on a touch screen
       `pointermove` fires while dragging, so every swipe used to lurch the
       wall sideways and fight the scroll. A finger is not a hovering cursor. */
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const wall = el.querySelector<HTMLElement>(`.${styles.wall}`);
    let onMove: ((e: PointerEvent) => void) | null = null;
    if (wall && finePointer) {
      const px = gsap.quickTo(wall, "x", { duration: 1.2, ease: "power3.out" });
      const py = gsap.quickTo(wall, "y", { duration: 1.2, ease: "power3.out" });
      onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const cx = ((e.clientX - r.left) / r.width - 0.5) * 2;
        const cy = ((e.clientY - r.top) / r.height - 0.5) * 2;
        px(cx * 30 * PARALLAX);
        py(cy * 20 * PARALLAX);
      };
      el.addEventListener("pointermove", onMove);
    }

    /* The title must NEVER depend on a scroll trigger firing. A `gsap.from`
       with autoAlpha immediately hides the element and only restores it when
       its trigger fires — inside a sticky scene that trigger can fail to
       resolve, and the heading stays invisible forever. `fromTo` with
       immediateRender:false leaves the heading visible by default and only
       animates if the trigger does fire. Fail-safe, not fail-hidden. */
    gsap.fromTo(
      `.${styles.head} > *`,
      { y: 36, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        duration: 0.9,
        ease: EASE.outExpo,
        stagger: 0.09,
        immediateRender: false,
        scrollTrigger: { trigger: el, start: "top 90%" },
      }
    );

    return () => {
      if (running) gsap.ticker.remove(tick);
      io.disconnect();
      ro.disconnect();
      st.kill();
      if (onMove) el.removeEventListener("pointermove", onMove);
    };
  }, [cols]);

  /* deal the 14 frames into columns, round-robin, preserving Gireesh's order */
  const columns: (typeof FRAMES)[] = Array.from({ length: cols }, () => []);
  FRAMES.forEach((f, i) => columns[i % cols].push(f));

  return (
    <section className={styles.gallery} id="gallery" ref={root}>
      <div className={styles.head}>
        <p className={styles.eyebrow}>
          <span>07</span> {t("gallery.eyebrow")}
        </p>
        <h2 className={styles.h2}>
          {t("gallery.h2a")}{" "}
          <em className={styles.serif}>{t("gallery.h2Em")}</em>
        </h2>
        <p className={styles.lede}>{t("gallery.lede")}</p>
      </div>

      <div className={styles.wallView}>
        {/* --cols is driven from JS so the grid can never disagree with the
            number of columns actually rendered */}
        <div className={styles.wall} style={{ "--cols": cols } as React.CSSProperties}>
          {columns.map((col, ci) => (
            <div className={styles.col} key={ci}>
              <div className={styles.colInner}>
                {/* rendered twice for the seamless wrap */}
                {[...col, ...col].map((f, i) => (
                  <figure
                    className={styles.tile}
                    key={`${f.id}-${i}`}
                    style={{ "--ar": f.ar } as React.CSSProperties}
                    aria-hidden={i >= col.length}
                  >
                    <img
                      src={f.src}
                      alt={i < col.length ? t("gallery.alt") : ""}
                      loading={ci < 3 && i < 2 ? "eager" : "lazy"}
                      decoding="async"
                      draggable={false}
                    />
                  </figure>
                ))}
              </div>
            </div>
          ))}
        </div>
        {/* soft edge mask — the reference's `fade`, as a mask rather than a
            dark overlay, so nothing is tinted */}
        <div className={styles.fade} aria-hidden="true" />
      </div>

      <div className={styles.foot}>
        <span className={styles.count}>
          {String(FRAMES.length).padStart(2, "0")} {t("gallery.frames")}
        </span>
        <span className={styles.hint}>{t("gallery.hint")}</span>
      </div>
    </section>
  );
}

```

## Customization
- `speed: alternating faster / slower`
- `scrub: true`
- `duration: 1.2`
- `ease: "power3.out" `
- `duration: 1.2`
- `ease: "power3.out" `
- `duration: 0.9`
- `ease: EASE.outExpo`
- `stagger: 0.09`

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
[Use the reproduction skill](../skills/fx-f25fe4c15acf/SKILL.md).
