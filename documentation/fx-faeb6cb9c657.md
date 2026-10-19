# Best seller bowls and shadow drift

ID: fx-faeb6cb9c657

## Visual preview
[Open the original live scene](/p/siaara-main/). Trigger: Load / viewport / pointer according to module. Target: .bs-shadow. Status: computed state change observed.

## Description
Shadow x8 over12s and bowls independent9.5s sine yoyo loops.

Record type: motion / transition. Category: Ambient motion / Ambient motion.

## Original source and attribution
[siaara-main/js/section5.js:98](../source-references/siaara-main/js/section5.js) (through line 158). Original project metadata and licensing files are retained in source-references/siaara-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, GSAP

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/siaara-main/ on the library server. To reuse the exact scene in another site, copy public/projects/siaara-main, source-references/siaara-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Shadow x8 over12s and bowls independent9.5s sine yoyo loops.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/ambient-motion/fx-faeb6cb9c657/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/ambient-motion/fx-faeb6cb9c657/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function startLiving() {
  gsap.to('.bs-shadow', {
    x: 8, duration: 12, ease: 'sine.inOut', yoyo: true, repeat: -1,
  });
  gsap.to('.bs-bowls', {
    y: 4, rotation: 0.35, transformOrigin: '30% 100%',
    duration: 9.5, ease: 'sine.inOut', yoyo: true, repeat: -1,
  });
}

function buildReveal() {
  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: '#bestSellers',
      start: 'top 72%',
      once: true,
    },
    onComplete: () => {
      /* hand animated props to the CSS spotlight — but NEVER wipe the
         items' inline style: it carries --step/--arch-h/flex-grow,
         and clearProps:'all' erasing them collapsed the arches */
      gsap.set(['.bs-arch', '.bs-arch img', '.bs-label', '.bs-shop'],
        { clearProps: 'all' });
      gsap.set('.bs-item',
        { clearProps: 'transform,translate,rotate,scale,opacity,visibility' });
      spotlight.arm();
      startLiving();
    },
  });

  tl.to(['.bs-shadow', '.bs-bowls'], {
      autoAlpha: 1, duration: 1.1, ease: 'power2.out', stagger: 0.12,
    }, 0)

    .to(['.bs-intro > *', '.bs-side'], {
      autoAlpha: 1, y: 0, duration: 0.95, ease: 'power3.out', stagger: 0.07,
    }, 0.15)

    /* each card rises into its own stepped position */
    .to('.bs-item', {
      y: 0, duration: 1.1, ease: 'power3.out', stagger: 0.13,
    }, 0.5)
    .to('.bs-arch', {
      clipPath: 'inset(0% 0% 0% 0%)',
      duration: 1.05, ease: 'power2.out', stagger: 0.13,
    }, 0.5)
    .to('.bs-arch img', {
      yPercent: 0, scale: 1,
      duration: 1.3, ease: 'power3.out', stagger: 0.13,
    }, 0.5)
    .to('.bs-label', {
      autoAlpha: 1, y: 0, duration: 0.7, ease: 'power2.out', stagger: 0.13,
    }, 0.85)
    .to('.bs-shop', {
      autoAlpha: 1, duration: 0.7, ease: 'power2.out', stagger: 0.13,
    }, 1.1)

    .to('.bs-nav', { autoAlpha: 1, duration: 0.7, ease: 'power2.out' }, 2.0);

  registerReveal('#bestSellers', tl);
}
```

## Customization
- `duration: 12`
- `ease: 'sine.inOut'`
- `duration: 9.5`
- `ease: 'sine.inOut'`
- `duration: 1.1`
- `ease: 'power2.out'`
- `stagger: 0.12`
- `duration: 0.95`
- `ease: 'power3.out'`
- `stagger: 0.07`
- `duration: 1.1`
- `ease: 'power3.out'`
- `stagger: 0.13`
- `duration: 1.05`
- `ease: 'power2.out'`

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
[Use the reproduction skill](../skills/fx-faeb6cb9c657/SKILL.md).
