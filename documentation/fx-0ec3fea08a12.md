# Hero typography swashes and header choreography

ID: fx-0ec3fea08a12

## Visual preview
[Open the original live scene](/p/siaara-main/). Trigger: Load / viewport / pointer according to module. Target: .eyebrow. Status: computed state change observed.

## Description
Masked headline, supporting text, divider scale, SVG swash stroke draw, header navigation and hero ornaments enter with coordinated timeline offsets.

Record type: motion / transition. Category: Typography / Text and typography.

## Original source and attribution
[siaara-main/js/intro.js:198](../source-references/siaara-main/js/intro.js) (through line 258). Original project metadata and licensing files are retained in source-references/siaara-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, GSAP

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/siaara-main/ on the library server. To reuse the exact scene in another site, copy public/projects/siaara-main, source-references/siaara-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Masked headline, supporting text, divider scale, SVG swash stroke draw, header navigation and hero ornaments enter with coordinated timeline offsets.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-0ec3fea08a12/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-0ec3fea08a12/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function buildTextReveal(tl, t0) {
  const rise = (targets, at, opts = {}) => {
    tl.fromTo(targets,
      { autoAlpha: 0, y: opts.y ?? 26, clipPath: 'inset(0% 0% 100% 0%)' },
      {
        autoAlpha: 1, y: 0, clipPath: 'inset(0% 0% -12% 0%)',
        duration: opts.dur ?? 0.9, ease: opts.ease ?? 'power3.out',
        stagger: opts.stagger ?? 0,
        clearProps: 'clipPath',
      }, at);
  };

  rise('.eyebrow', t0 + 0.3, { y: 18 });
  rise('.display', t0 + 0.4, { y: 44, dur: 1.15, ease: 'expo.out' });

  /* the header softly emerges once the scene is alive — minimal motion */
  tl.to('#siteHeader', {
      autoAlpha: 1, y: 0, duration: 1.05, ease: 'power2.out',
    }, t0 + 0.72)
    .fromTo('#mainNav .nav-link',
      { autoAlpha: 0, y: -9 },
      { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out', stagger: 0.045, clearProps: 'opacity,visibility,transform' },
      t0 + 0.78)
    .fromTo('.header-utils > *',
      { autoAlpha: 0, y: -7 },
      { autoAlpha: 1, y: 0, duration: 0.75, ease: 'power2.out', stagger: 0.055, clearProps: 'opacity,visibility,transform' },
      t0 + 0.92)
    .fromTo('.header-rule',
      { scaleX: 0 },
      { scaleX: 1, duration: 1.25, ease: 'power2.inOut' },
      t0 + 0.85);

  /* the swash draws itself after the word settles */
  tl.set(swashLines, { strokeDasharray: 640, strokeDashoffset: 640, opacity: 1 }, 0)
    .to(swashLines, {
      strokeDashoffset: 0, duration: 1.05, ease: 'power2.inOut', stagger: 0.18,
    }, t0 + 0.95);

  rise('.subline', t0 + 0.58, { y: 20 });
  rise('.cta', t0 + 0.72, { y: 22 });

  /* the signature statement assembles on its grid */
  tl.set('.signature', { autoAlpha: 1 }, t0 + 0.88)
    .fromTo('.signature-overline',
      { autoAlpha: 0, y: 10 },
      { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power3.out' }, t0 + 0.88)
    .fromTo('.signature-rule',
      { scaleX: 0 },
      { scaleX: 1, duration: 1.0, ease: 'power2.inOut' }, t0 + 0.95)
    .fromTo('.signature-grid li',
      { autoAlpha: 0, y: 16 },
      { autoAlpha: 1, y: 0, duration: 0.85, ease: 'power3.out', stagger: 0.09 }, t0 + 1.0);

  rise('.hero-side', t0 + 1.08, { y: 18 });

  tl.fromTo('.hero-script',
    { autoAlpha: 0, rotation: -2, y: 12 },
    { autoAlpha: 1, rotation: 0, y: 0, duration: 1.0, ease: 'power2.out' }, t0 + 1.15);

  rise('.hero-scroll', t0 + 1.28, { y: 14 });

```

## Customization
- `duration: opts.dur ?? 0.9`
- `ease: opts.ease ?? 'power3.out'`
- `stagger: opts.stagger ?? 0`
- `ease: 'expo.out' `
- `duration: 1.05`
- `ease: 'power2.out'`
- `duration: 0.8`
- `ease: 'power2.out'`
- `stagger: 0.045`
- `duration: 0.75`
- `ease: 'power2.out'`
- `stagger: 0.055`
- `duration: 1.25`
- `ease: 'power2.inOut' `
- `duration: 1.05`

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
[Use the reproduction skill](../skills/fx-0ec3fea08a12/SKILL.md).
