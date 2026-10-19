# Fabric curtain and spinning docked logo transition

ID: fx-e104d9f9ebd1

## Visual preview
[Open the original live scene](/p/siaara-main/). Trigger: Load / viewport / pointer according to module. Target: .ripple. Status: computed state change observed.

## Description
Ring pulses expand/fade, floral ornaments scatter, shader fabric sweeps via ty/tx/rot/amp; logo rotates -360 and lands in header with overshoot correction.

Record type: motion / transition. Category: Transitions / Page transitions.

## Original source and attribution
[siaara-main/js/intro.js:127](../source-references/siaara-main/js/intro.js) (through line 187). Original project metadata and licensing files are retained in source-references/siaara-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, GSAP

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/siaara-main/ on the library server. To reuse the exact scene in another site, copy public/projects/siaara-main, source-references/siaara-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Ring pulses expand/fade, floral ornaments scatter, shader fabric sweeps via ty/tx/rot/amp; logo rotates -360 and lands in header with overshoot correction.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/transitions/fx-e104d9f9ebd1/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/transitions/fx-e104d9f9ebd1/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function reveal() {
  if (state !== 'arriving') return;
  state = 'transition';

  idleTweens.forEach((t) => t.kill());

  const target = logoTarget();
  heroImg.style.transformOrigin = `${target.cx}px ${target.cy}px`;
  const landScale = target.d / D;

  const tl = gsap.timeline();
  revealTl = tl;

  /* the circle expands — graceful ripples from the rim */
  tl.fromTo('.ripple', { scale: 1, opacity: 0 },
      { opacity: 0.5, duration: 0.2, stagger: 0.16, ease: 'sine.out' }, 0.05)
    .to('.ripple',
      { scale: 3.4, opacity: 0, duration: 1.5, stagger: 0.16, ease: 'power2.out' }, 0.2)
    .to('.ring-rest-1, .ring-rest-2',
      { scale: 1.6, opacity: 0, duration: 1.0, ease: 'power2.out' }, 0.1);

  /* florals drift outward and dissolve */
  florals.forEach((f, i) => {
    const a = (parseFloat(f.dataset.a) * Math.PI) / 180;
    const r = parseFloat(f.dataset.r) * (D / 2) * 1.75;
    const s = parseFloat(f.style.width);
    tl.to(f, {
      x: LC.x + Math.cos(a) * r - s / 2,
      y: LC.y - Math.sin(a) * r - s / 2,
      rotation: `+=${gsap.utils.random(-24, 24)}`,
      autoAlpha: 0,
      duration: 1.0, ease: 'power2.in',
    }, 0.08 + i * 0.045);
  });

  /* silk sweeps in from the top right, swinging level as it settles */
  tl.add(() => { fabricOn = true; gsap.set(canvas, { autoAlpha: 1 }); }, 0.3)
    .to(fab.state, { ty: 1.45, duration: 1.6, ease: 'power2.inOut' }, 0.32)
    .to(fab.state, { tx: 0, duration: 1.6, ease: 'power1.inOut' }, 0.32)
    .to(fab.state, { rot: 0.03, duration: 1.6, ease: 'power1.inOut' }, 0.32)
    .to(fab.state, { amp: 0.1, duration: 0.75, ease: 'power1.in' }, 0.32)
    .to(fab.state, { amp: 0.04, duration: 1.0, ease: 'sine.out' }, 1.15)

    /* hero forms behind the silk while the screen is covered */
    .set(hero, { autoAlpha: 1 }, 1.6)
    .to(intro, { autoAlpha: 0, duration: 0.35 }, 1.7)

    /* the same logo rolls toward its header position */
    .to(logo, { scale: landScale, duration: 1.65, ease: 'power3.inOut' }, 0.55)
    .to(logo, { x: target.cx - D / 2, duration: 1.65, ease: 'power2.inOut' }, 0.55)
    .to(logo, { y: target.cy - D / 2, duration: 1.65, ease: 'power3.inOut' }, 0.55)
    .to(logo, { rotation: -360, duration: 1.65, ease: 'power2.inOut' }, 0.55)
    .add(() => logo.classList.add('is-landed'), 2.2)
    .to(logo, { scale: landScale * 0.96, duration: 0.16, ease: 'power2.out' }, 2.2)
    .to(logo, { scale: landScale, duration: 0.55, ease: 'back.out(2.4)' }, 2.36)

    /* the silk keeps falling — its far hem reveals the hero */
    .to(fab.state, { ty: -4.3, duration: 1.75, ease: 'power3.inOut' }, 1.9)
    .to(fab.state, { tx: -0.45, rot: 0.08, duration: 1.75, ease: 'power2.inOut' }, 1.9)
    .to(fab.state, { amp: 0.055, duration: 0.9, ease: 'sine.inOut' }, 1.95)

```

## Customization
- `duration: 0.2`
- `stagger: 0.16`
- `ease: 'sine.out' `
- `duration: 1.5`
- `stagger: 0.16`
- `ease: 'power2.out' `
- `duration: 1.0`
- `ease: 'power2.out' `
- `duration: 1.0`
- `ease: 'power2.in'`
- `duration: 1.6`
- `ease: 'power2.inOut' `
- `duration: 1.6`
- `ease: 'power1.inOut' `
- `duration: 1.6`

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
[Use the reproduction skill](../skills/fx-e104d9f9ebd1/SKILL.md).
