# main · voyage Scene

ID: fx-fb9ce2b115f7

## Visual preview
[Open the original live scene](/p/one-piece--main/). Trigger: Scroll position / viewport progression. Target: img. Status: target found · motion unverified.

## Description
Visual treatment for img. const sec = $('.voyage'); const cards = $$('.card', sec); const GAP = 480; const START = -900; const TRAVEL = cards.length * GAP + 1800; const W = vw(); const H = vh(); const items = cards.map(card => { const x = Number(card.dataset.x) * (desktop ? 1 : 0.62); const y = Number(card.dataset.y) * (desktop ? 1 : 0.9); const w = Number(card.dataset.w) * (desktop ? 1 : 1.9); gsap.set(card, { width: (w * W) / 100, xPercent: -50, yPercent: -50, x: (x * W

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[one-piece--main/js/main.js:441](../source-references/one-piece--main/js/main.js) (through line 494). Original project metadata and licensing files are retained in source-references/one-piece--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, Framer Motion, Canvas 2D, Lenis

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/one-piece--main/ on the library server. To reuse the exact scene in another site, copy public/projects/one-piece--main, source-references/one-piece--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. gsap.set(card, { width: (w * W) / 100, xPercent: -50, yPercent: -50, x: (x * W) / 100, y: (y * H) / 100, z: START, opacity: 0 });
2. return { card, z: gsap.quickSetter(card, 'z', 'px'), o: gsap.quickSetter(card, 'opacity'), shown: false };
3. trigger: sec, start: () => `top bottom+=${vh() * 2}`, once: true,
4. defaults: { ease: 'none' },
5. trigger: sec, start: 'top top', end: '+=520%', pin: true, scrub: 1,
6. tl.to(state, { p: 1, duration: 1, onUpdate: () => render(state.p) }, 0)
7. .to('.voyage__intro', { opacity: 0, scale: 0.94, duration: 0.07 }, 0.91);
8. const lines = SplitText.create('.voyage__title', { type: 'lines', mask: 'lines' }).lines;
9. gsap.from(lines, {
10. yPercent: 110, stagger: 0.1, ease: 'power3.out',
11. scrollTrigger: { trigger: sec, start: 'top 75%', end: 'top 10%', scrub: 0.8 },
12. gsap.from('.voyage__kicker, .voyage__sub', {
13. opacity: 0, y: 18, stagger: 0.12, ease: 'power2.out',
14. scrollTrigger: { trigger: sec, start: 'top 70%', end: 'top 15%', scrub: 0.8 },

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-fb9ce2b115f7/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-fb9ce2b115f7/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function voyageScene(desktop) {
    const sec = $('.voyage');
    const cards = $$('.card', sec);
    const GAP = 480;
    const START = -900;
    const TRAVEL = cards.length * GAP + 1800;
    const W = vw();
    const H = vh();
    const items = cards.map(card => {
      const x = Number(card.dataset.x) * (desktop ? 1 : 0.62);
      const y = Number(card.dataset.y) * (desktop ? 1 : 0.9);
      const w = Number(card.dataset.w) * (desktop ? 1 : 1.9);
      gsap.set(card, { width: (w * W) / 100, xPercent: -50, yPercent: -50, x: (x * W) / 100, y: (y * H) / 100, z: START, opacity: 0 });
      return { card, z: gsap.quickSetter(card, 'z', 'px'), o: gsap.quickSetter(card, 'opacity'), shown: false };
    });
    const render = p => {
      items.forEach((it, i) => {
        const z = START - i * GAP + p * TRAVEL;
        // fade in out of the white distance, fade out just before reaching the lens
        const o = gsap.utils.clamp(0, 1, (z + 4600) / 3000) * gsap.utils.clamp(0, 1, (720 - z) / 520);
        const show = o > 0.004;
        if (show !== it.shown) { it.shown = show; it.card.style.visibility = show ? 'visible' : 'hidden'; }
        if (show) { it.z(Math.min(z, 880)); it.o(o); }
      });
    };
    const state = { p: 0 };
    render(0);
    // decode every picture before the flight starts, so none of them pops in mid-air
    ScrollTrigger.create({
      trigger: sec, start: () => `top bottom+=${vh() * 2}`, once: true,
      onEnter: () => cards.forEach(c => { const img = c.querySelector('img'); img.loading = 'eager'; img.decode().catch(() => {}); }),
    });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: sec, start: 'top top', end: '+=520%', pin: true, scrub: 1,
        onUpdate: inkFor(sec, () => 'light'),
      },
    });
    tl.to(state, { p: 1, duration: 1, onUpdate: () => render(state.p) }, 0)
      .to('.voyage__intro', { opacity: 0, scale: 0.94, duration: 0.07 }, 0.91);

    const lines = SplitText.create('.voyage__title', { type: 'lines', mask: 'lines' }).lines;
    gsap.from(lines, {
      yPercent: 110, stagger: 0.1, ease: 'power3.out',
      scrollTrigger: { trigger: sec, start: 'top 75%', end: 'top 10%', scrub: 0.8 },
    });
    gsap.from('.voyage__kicker, .voyage__sub', {
      opacity: 0, y: 18, stagger: 0.12, ease: 'power2.out',
      scrollTrigger: { trigger: sec, start: 'top 70%', end: 'top 15%', scrub: 0.8 },
    });
  }

```

## Customization
- `ease: 'none' `
- `scrub: 1`
- `duration: 1`
- `duration: 0.07 `
- `stagger: 0.1`
- `ease: 'power3.out'`
- `scrub: 0.8 `
- `stagger: 0.12`
- `ease: 'power2.out'`
- `scrub: 0.8 `

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-fb9ce2b115f7/SKILL.md).
