# main · prologue Scene

ID: fx-b0fbe1b6052d

## Visual preview
[Open the original live scene](/p/one-piece--main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
main · prologue Scene. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[one-piece--main/js/main.js:222](../source-references/one-piece--main/js/main.js) (through line 242). Original project metadata and licensing files are retained in source-references/one-piece--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, Framer Motion, Canvas 2D, Lenis

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/one-piece--main/ on the library server. To reuse the exact scene in another site, copy public/projects/one-piece--main, source-references/one-piece--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. defaults: { ease: 'none' },
2. trigger: sec, start: 'top top', end: '+=240%', pin: true, scrub: 0.8,
3. tl.to('.scroll-cue', { opacity: 0, duration: 0.05 }, 0)
4. .to('.prologue__intro', { opacity: 0, y: -40, filter: 'blur(8px)', duration: 0.18, ease: 'power1.in' }, 0.04)
5. .to('.prologue .letterbox i', { scaleY: 0, duration: 0.2, ease: 'power2.inOut' }, 0.2)
6. .fromTo(film, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(18% 27% 38% 27% round 6px)', duration: 0.4, ease: 'power3.inOut' }, 0.24)
7. .to(hero, { scale: 1, duration: 0.4, ease: 'power3.inOut' }, 0.24)
8. .fromTo('.band', { yPercent: 101, autoAlpha: 1 }, { yPercent: 0, duration: 0.32, ease: 'power3.out' }, 0.52)
9. .from('.band__title span', { yPercent: 120, opacity: 0, stagger: 0.07, duration: 0.26, ease: 'power3.out' }, 0.6)
10. .from('.band .seal', { scale: 0.6, opacity: 0, rotation: -8, stagger: 0.05, duration: 0.2, ease: 'back.out(2)' }, 0.66)
11. .to({}, { duration: 0.12 });

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-b0fbe1b6052d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-b0fbe1b6052d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function prologueScene() {
    const sec = $('.prologue');
    const film = $('.prologue__film');
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: sec, start: 'top top', end: '+=240%', pin: true, scrub: 0.8,
        onUpdate: inkFor(sec, () => (tl.scrollTrigger && tl.scrollTrigger.progress < 0.42 ? 'dark' : 'light')),
      },
    });
    tl.to('.scroll-cue', { opacity: 0, duration: 0.05 }, 0)
      .to('.prologue__intro', { opacity: 0, y: -40, filter: 'blur(8px)', duration: 0.18, ease: 'power1.in' }, 0.04)
      .to('.prologue .letterbox i', { scaleY: 0, duration: 0.2, ease: 'power2.inOut' }, 0.2)
      .fromTo(film, { clipPath: 'inset(0% 0% 0% 0% round 0px)' }, { clipPath: 'inset(18% 27% 38% 27% round 6px)', duration: 0.4, ease: 'power3.inOut' }, 0.24)
      .to(hero, { scale: 1, duration: 0.4, ease: 'power3.inOut' }, 0.24)
      .fromTo('.band', { yPercent: 101, autoAlpha: 1 }, { yPercent: 0, duration: 0.32, ease: 'power3.out' }, 0.52)
      .from('.band__title span', { yPercent: 120, opacity: 0, stagger: 0.07, duration: 0.26, ease: 'power3.out' }, 0.6)
      .from('.band .seal', { scale: 0.6, opacity: 0, rotation: -8, stagger: 0.05, duration: 0.2, ease: 'back.out(2)' }, 0.66)
      .to({}, { duration: 0.12 });
  }

```

## Customization
- `ease: 'none' `
- `scrub: 0.8`
- `duration: 0.05 `
- `duration: 0.18`
- `ease: 'power1.in' `
- `duration: 0.2`
- `ease: 'power2.inOut' `
- `duration: 0.4`
- `ease: 'power3.inOut' `
- `duration: 0.4`
- `ease: 'power3.inOut' `
- `duration: 0.32`
- `ease: 'power3.out' `
- `stagger: 0.07`
- `duration: 0.26`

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
[Use the reproduction skill](../skills/fx-b0fbe1b6052d/SKILL.md).
