# Breathing logo and drifting flowers

ID: fx-e831ebbc7de2

## Visual preview
[Open the original live scene](/p/siaara-main/). Trigger: Load / viewport / pointer according to module. Target: .ripple. Status: computed state change observed.

## Description
Logo scales to 1.014 in 3.6s sine yoyo; flowers wander random x/y/rotation over 4.5–8s repeats.

Record type: motion / transition. Category: Ambient motion / Ambient motion.

## Original source and attribution
[siaara-main/js/intro.js:109](../source-references/siaara-main/js/intro.js) (through line 169). Original project metadata and licensing files are retained in source-references/siaara-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript, GSAP

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/siaara-main/ on the library server. To reuse the exact scene in another site, copy public/projects/siaara-main, source-references/siaara-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. Logo scales to 1.014 in 3.6s sine yoyo; flowers wander random x/y/rotation over 4.5–8s repeats.

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/ambient-motion/fx-e831ebbc7de2/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/ambient-motion/fx-e831ebbc7de2/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function startBreath() {
  if (state !== 'arriving') return;
  idleTweens.push(gsap.to(logo, {
    scale: 1.014, duration: 3.6, ease: 'sine.inOut', yoyo: true, repeat: -1,
  }));
  for (const f of florals) {
    idleTweens.push(gsap.to(f, {
      x: `+=${gsap.utils.random(-12, 12)}`,
      y: `+=${gsap.utils.random(-14, 9)}`,
      rotation: `+=${gsap.utils.random(-9, 9)}`,
      duration: gsap.utils.random(4.5, 8),
      ease: 'sine.inOut', yoyo: true, repeat: -1,
    }));
  }
}

/* ---------- reveal: silk → hero → logo lands ---------- */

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

```

## Customization
- `duration: 3.6`
- `ease: 'sine.inOut'`
- `duration: gsap.utils.random(4.5`
- `ease: 'sine.inOut'`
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
[Use the reproduction skill](../skills/fx-e831ebbc7de2/SKILL.md).
