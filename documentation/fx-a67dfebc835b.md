# New arrivals staggered bottom image wipe

ID: fx-a67dfebc835b

## Visual preview
[Open the original live scene](/p/siaara-main/). Trigger: Load / viewport / pointer according to module. Target: .na-frame. Status: computed state change observed.

## Description
Frames clip from inset(100% 0 0 0), images descend from yPercent7 scale1.045; intro/captions/nav fade up with 0.16s card stagger.

Record type: motion / transition. Category: Images & media / Image reveals.

## Original source and attribution
[siaara-main/js/section2.js:146](../source-references/siaara-main/js/section2.js) (through line 201). Original project metadata and licensing files are retained in source-references/siaara-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, GSAP

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/siaara-main/ on the library server. To reuse the exact scene in another site, copy public/projects/siaara-main, source-references/siaara-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Frames clip from inset(100% 0 0 0), images descend from yPercent7 scale1.045; intro/captions/nav fade up with 0.16s card stagger.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/images-media/fx-a67dfebc835b/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-a67dfebc835b/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function buildReveal() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#newArrivals',
      start: 'top 72%',
      once: true,
    },
    onComplete: () => {
      revealed = true;
      /* hand the cards to the CSS spotlight system: the entrance ends at
         identity, so clearing its inline styles changes nothing visually */
      gsap.set(['.na-frame', '.na-frame img', '.na-card figcaption'], { clearProps: 'all' });
      interactive = true;
    },
  });

  /* phase 1 — the text settles in as one group */
  tl.to(['.na-intro', '.na-ethos', '.na-statement'], {
      autoAlpha: 1, y: 0, duration: 0.95, ease: 'power3.out', stagger: 0.07,
    }, 0)

    /* phase 2 — each image is unveiled upward, editorial mask reveal */
    .to('.na-frame', {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 1.05, ease: 'power2.out', stagger: 0.16,
    }, 0.3)
    .to('.na-frame img', {
      yPercent: 0, scale: 1,
      duration: 1.3, ease: 'power3.out', stagger: 0.16,
    }, 0.3)

    /* captions follow their image, quietly */
    .to('.na-card figcaption', {
      autoAlpha: 1, y: 0, duration: 0.75, ease: 'power2.out', stagger: 0.16,
    }, 0.78)

    .to('.na-nav', { autoAlpha: 1, duration: 0.7, ease: 'power2.out' }, 1.55);

  registerReveal('#newArrivals', tl);
}

export function initSection2(reducedMotion) {
  document.getElementById('naPrev').addEventListener('click', () => go(-1));
  document.getElementById('naNext').addEventListener('click', () => go(1));
  watchTrackScroll();
  wireSpotlight();
  setCounter(0);

  if (reducedMotion) {         /* section stays statically visible */
    revealed = true;
    interactive = true;
    return;
  }
  setInitial();
  buildReveal();
}
```

## Customization
- `duration: 0.95`
- `ease: 'power3.out'`
- `stagger: 0.07`
- `duration: 1.05`
- `ease: 'power2.out'`
- `stagger: 0.16`
- `duration: 1.3`
- `ease: 'power3.out'`
- `stagger: 0.16`
- `duration: 0.75`
- `ease: 'power2.out'`
- `stagger: 0.16`
- `duration: 0.7`
- `ease: 'power2.out' `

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
[Use the reproduction skill](../skills/fx-a67dfebc835b/SKILL.md).
