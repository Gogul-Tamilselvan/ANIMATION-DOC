# Hero entrance, counters and ambient composition

ID: fx-ba738b9ae0c5

## Visual preview
[Open the original live scene](/p/-Gireesh-Portfolio-master/). Trigger: Pointer interaction; see the original event handlers. Target: #hero. Status: target absent in tested states.

## Description
Viewport entrance exposes layered portrait arch, head copy, side labels and synchronized numerical count-ups; idle particles/glows and pointer parallax continue after arrival.

Record type: motion / transition. Category: Pointer & physics / Cursor & pointer.

## Original source and attribution
[-Gireesh-Portfolio-master/components/sections/Hero/Hero.tsx:42](../source-references/-Gireesh-Portfolio-master/components/sections/Hero/Hero.tsx) (through line 170). Original project metadata and licensing files are retained in source-references/-Gireesh-Portfolio-master. No new license is granted for source, brands, fonts or media.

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
1. Viewport entrance exposes layered portrait arch, head copy, side labels and synchronized numerical count-ups; idle particles/glows and pointer parallax continue after arrival.
2. defaults: { ease: EASE.outExpo, immediateRender: false },
3. tl.from(`.${styles.ambient} > *`, { autoAlpha: 0, duration: 1.8, stagger: 0.06, ease: "power1.out" }, 0)
4. .from(`.${styles.kicker}`, { y: 22, autoAlpha: 0, duration: 0.7 }, 0.1)
5. .from(`.${styles.row}`, { y: 70, autoAlpha: 0, duration: 1.05, stagger: 0.12 }, "-=0.45")
6. .from(`.${styles.sub}`, { y: 24, autoAlpha: 0, duration: 0.8 }, "-=0.7")
7. .from(`.${styles.ctas} > *`, { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, "-=0.55")
8. { scaleY: 0.85, autoAlpha: 0, transformOrigin: "bottom center", duration: 0.9, ease: "power3.out" },
9. { scaleY: 0.9, autoAlpha: 0, transformOrigin: "bottom center", duration: 1.0, ease: "power3.out" },
10. .from(`.${styles.portrait}`, { y: 110, autoAlpha: 0, duration: 1.15, ease: "power3.out" }, "-=0.75")
11. { y: 40, autoAlpha: 0, duration: 0.85, stagger: 0.09, ease: "back.out(1.3)" },
12. .from(`.${styles.scrollCue}`, { y: 16, autoAlpha: 0, duration: 0.7 }, "-=0.6");
13. duration: 1.3,
14. ease: "power2.out",
15. duration: gsap.utils.random(4, 7),
16. ease: "sine.inOut",
17. duration: 5.5,
18. ease: "sine.inOut",
19. x: gsap.quickTo(layer, "x", { duration: 1.1, ease: "power3.out" }),
20. y: gsap.quickTo(layer, "y", { duration: 1.1, ease: "power3.out" }),
21. ? gsap.quickTo(portraitEl, "rotation", { duration: 1.4, ease: "power3.out" })
22. scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },

Source conditions: []
Related files: components/sections/Hero/Hero.module.css

## Reusable implementation
[Context player](../animations/pointer-physics/fx-ba738b9ae0c5/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-ba738b9ae0c5/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```tsx
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const { t } = useLang();

  useEffect(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      /* ---------- Entrance: plays when the hero ARRIVES (revealed by the
         tunnel opening above it), not on page load ---------- */
      const tl = gsap.timeline({
        /* immediateRender:false is load-bearing here, not a nicety. Every
           tween below is a `.from()`, which by default hides its target the
           moment the timeline is built and only restores it when the trigger
           fires. If that trigger never resolves — which happens when the
           section is held inside a scene — the kicker, sub-copy and BOTH
           CTAs stay invisible forever. This way the hero renders complete
           and the entrance is an enhancement layered on top. */
        defaults: { ease: EASE.outExpo, immediateRender: false },
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });

      tl.from(`.${styles.ambient} > *`, { autoAlpha: 0, duration: 1.8, stagger: 0.06, ease: "power1.out" }, 0)
        .from(`.${styles.kicker}`, { y: 22, autoAlpha: 0, duration: 0.7 }, 0.1)
        .from(`.${styles.row}`, { y: 70, autoAlpha: 0, duration: 1.05, stagger: 0.12 }, "-=0.45")
        .from(`.${styles.sub}`, { y: 24, autoAlpha: 0, duration: 0.8 }, "-=0.7")
        .from(`.${styles.ctas} > *`, { y: 18, autoAlpha: 0, duration: 0.6, stagger: 0.08 }, "-=0.55")
        .from(
          `.${styles.archLine}`,
          { scaleY: 0.85, autoAlpha: 0, transformOrigin: "bottom center", duration: 0.9, ease: "power3.out" },
          "-=0.5"
        )
        .from(
          `.${styles.arch}`,
          { scaleY: 0.9, autoAlpha: 0, transformOrigin: "bottom center", duration: 1.0, ease: "power3.out" },
          "<0.08"
        )
        .from(`.${styles.portrait}`, { y: 110, autoAlpha: 0, duration: 1.15, ease: "power3.out" }, "-=0.75")
        .from(
          `.${styles.statCard}`,
          { y: 40, autoAlpha: 0, duration: 0.85, stagger: 0.09, ease: "back.out(1.3)" },
          "-=0.75"
        )
        .from(`.${styles.scrollCue}`, { y: 16, autoAlpha: 0, duration: 0.7 }, "-=0.6");

      /* stat count-up — synced to the entrance timeline, not page load */
      tl.call(
        () => {
          gsap.utils.toArray<HTMLElement>(`.${styles.statNum}`).forEach((numEl) => {
            const target = Number(numEl.dataset.count || 0);
            const obj = { v: 0 };
            gsap.to(obj, {
              v: target,
              duration: 1.3,
              ease: "power2.out",
              onUpdate: () => {
                numEl.firstChild!.textContent = String(Math.round(obj.v));
              },
            });
          });
        },
        [],
        "-=0.9"
      );

      /* ---------- Idle life ---------- */
      gsap.utils.toArray<HTMLElement>(`.${styles.particle}`).forEach((p) => {
        gsap.to(p, {
          y: `+=${gsap.utils.random(-18, 18)}`,
          x: `+=${gsap.utils.random(-10, 10)}`,
          duration: gsap.utils.random(4, 7),
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: gsap.utils.random(0, 2),
        });
      });
      gsap.utils.toArray<HTMLElement>(`.${styles.glow}`).forEach((g, i) => {
        gsap.to(g, {
          opacity: 0.55,
          duration: 5.5,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          delay: i * 2,
        });
      });

      /* ---------- Mouse: layered parallax + a breath of portrait tilt ---------- */
      const layers = gsap.utils.toArray<HTMLElement>("[data-depth]");
      const setters = layers.map((layer) => ({
        depth: Number(layer.dataset.depth),
        x: gsap.quickTo(layer, "x", { duration: 1.1, ease: "power3.out" }),
        y: gsap.quickTo(layer, "y", { duration: 1.1, ease: "power3.out" }),
      }));
      const portraitEl = el.querySelector(`.${styles.portrait}`);
      const tilt = portraitEl
        ? gsap.quickTo(portraitEl, "rotation", { duration: 1.4, ease: "power3.out" })
        : null;
      const onMove = (e: MouseEvent) => {
        const cx = (e.clientX / window.innerWidth - 0.5) * 2;
        const cy = (e.clientY / window.innerHeight - 0.5) * 2;
        setters.forEach((s) => {
          s.x(cx * s.depth * 80);
          s.y(cy * s.depth * 44);
        });
        tilt?.(cx * 1.2);
      };
      window.addEventListener("mousemove", onMove);

      /* ---------- Scroll: gentle layered exit ---------- */
      gsap
        .timeline({
          scrollTrigger: { trigger: el, start: "top top", end: "bottom top", scrub: true },
        })
        .to(`.${styles.head}`, { y: -60, autoAlpha: 0.2 }, 0)
        .to(`.${styles.arch}`, { y: 50 }, 0)
        .to([`.${styles.sideL}`, `.${styles.sideR}`], { y: -34 }, 0)
        .to(`.${styles.ambient}`, { autoAlpha: 0 }, 0);

      return () => window.removeEventListener("mousemove", onMove);
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section className={styles.hero} id="home" ref={root}>
```

## Customization
- `ease: EASE.outExpo`
- `duration: 1.8`
- `stagger: 0.06`
- `ease: "power1.out" `
- `duration: 0.7 `
- `duration: 1.05`
- `stagger: 0.12 `
- `duration: 0.8 `
- `duration: 0.6`
- `stagger: 0.08 `
- `duration: 0.9`
- `ease: "power3.out" `
- `duration: 1.0`
- `ease: "power3.out" `
- `duration: 1.15`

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
[Use the reproduction skill](../skills/fx-ba738b9ae0c5/SKILL.md).
