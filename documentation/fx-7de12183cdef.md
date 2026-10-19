# main · epilogue Scene

ID: fx-7de12183cdef

## Visual preview
[Open the original live scene](/p/one-piece--main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
main · epilogue Scene. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Canvas & particles / Background and particle effects.

## Original source and attribution
[one-piece--main/js/main.js:594](../source-references/one-piece--main/js/main.js) (through line 628). Original project metadata and licensing files are retained in source-references/one-piece--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, Framer Motion, Canvas 2D, Lenis

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/one-piece--main/ on the library server. To reuse the exact scene in another site, copy public/projects/one-piece--main, source-references/one-piece--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. const lines = SplitText.create('.epilogue__line', { type: 'lines', mask: 'lines' }).lines;
2. gsap.from(lines, {
3. yPercent: 110, stagger: 0.12, ease: 'power3.out',
4. scrollTrigger: { trigger: sec, start: 'top 80%', end: 'top 15%', scrub: 0.8 },
5. defaults: { ease: 'none' },
6. trigger: sec, start: 'top top', end: '+=280%', pin: true, scrub: 0.8,
7. tl.to({}, { duration: 0.1 })
8. .fromTo(film, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3, ease: 'power3.inOut' })
9. .fromTo(video, { scale: 1.3 }, { scale: 1.02, duration: 0.5, ease: 'power2.out' }, '<')
10. .fromTo('.epilogue .letterbox i', { scaleY: 0 }, { scaleY: 1, duration: 0.14, ease: 'power2.out' }, '-=0.08')
11. .fromTo(mark, { opacity: 0, letterSpacing: '0.62em' }, { opacity: 1, letterSpacing: '0.3em', duration: 0.2, ease: 'power2.out' }, '<')
12. .to(mark, { opacity: 0, duration: 0.08 }, '+=0.1')
13. .to(video, { filter: 'brightness(0.38) saturate(0.7)', duration: 0.1 }, '<')
14. .fromTo(tbc, { opacity: 0, scale: 1.8, rotation: -7 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.1, ease: 'back.out(2.4)' }, '<+0.03')
15. .to(stage, { keyframes: { x: [0, -16, 12, -8, 5, 0], y: [0, 6, -5, 3, -1, 0] }, duration: 0.07 }, '>-0.015')
16. .to({}, { duration: 0.14 });

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/canvas-particles/fx-7de12183cdef/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/canvas-particles/fx-7de12183cdef/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function epilogueScene() {
    const sec = $('.epilogue');
    const stage = $('.epilogue__stage', sec);
    const film = $('.epilogue__film', sec);
    const video = $('.film__video', film);
    const mark = $('.epilogue__mark', sec);
    const tbc = $('.epilogue__tbc', sec);

    const lines = SplitText.create('.epilogue__line', { type: 'lines', mask: 'lines' }).lines;
    gsap.from(lines, {
      yPercent: 110, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: sec, start: 'top 80%', end: 'top 15%', scrub: 0.8 },
    });

    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: sec, start: 'top top', end: '+=280%', pin: true, scrub: 0.8,
        onUpdate: inkFor(sec, () => (tl.scrollTrigger && tl.scrollTrigger.progress > 0.2 ? 'dark' : 'light')),
      },
    });
    tl.to({}, { duration: 0.1 })
      .fromTo(film, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.3, ease: 'power3.inOut' })
      .fromTo(video, { scale: 1.3 }, { scale: 1.02, duration: 0.5, ease: 'power2.out' }, '<')
      .fromTo('.epilogue .letterbox i', { scaleY: 0 }, { scaleY: 1, duration: 0.14, ease: 'power2.out' }, '-=0.08')
      .fromTo(mark, { opacity: 0, letterSpacing: '0.62em' }, { opacity: 1, letterSpacing: '0.3em', duration: 0.2, ease: 'power2.out' }, '<')
      .to(mark, { opacity: 0, duration: 0.08 }, '+=0.1')
      // the end card slams in like the last frame of an episode
      .to(video, { filter: 'brightness(0.38) saturate(0.7)', duration: 0.1 }, '<')
      .fromTo(tbc, { opacity: 0, scale: 1.8, rotation: -7 }, { opacity: 1, scale: 1, rotation: 0, duration: 0.1, ease: 'back.out(2.4)' }, '<+0.03')
      .to(stage, { keyframes: { x: [0, -16, 12, -8, 5, 0], y: [0, 6, -5, 3, -1, 0] }, duration: 0.07 }, '>-0.015')
      .to({}, { duration: 0.14 });
  }

  // header follows whichever scene holds the middle of the screen
```

## Customization
- `stagger: 0.12`
- `ease: 'power3.out'`
- `scrub: 0.8 `
- `ease: 'none' `
- `scrub: 0.8`
- `duration: 0.1 `
- `duration: 0.3`
- `ease: 'power3.inOut' `
- `duration: 0.5`
- `ease: 'power2.out' `
- `duration: 0.14`
- `ease: 'power2.out' `
- `duration: 0.2`
- `ease: 'power2.out' `
- `duration: 0.08 `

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
[Use the reproduction skill](../skills/fx-7de12183cdef/SKILL.md).
