# snow · create Snowfield

ID: fx-9dcec85ef60c

## Visual preview
[Open the original live scene](/p/GoT-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
snow · create Snowfield. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[GoT-main/src/fx/snow.js:24](../source-references/GoT-main/src/fx/snow.js) (through line 53). Original project metadata and licensing files are retained in source-references/GoT-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, Canvas 2D

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GoT-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GoT-main, source-references/GoT-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "@fontsource/cinzel": "^5.2.5",
  "@fontsource/cormorant-garamond": "^5.2.5",
  "gsap": "^3.13.0",
  "lenis": "^1.3.8"
}
```

## Animation breakdown
1. const flakes = Array.from({ length: FLAKES }, () => ({
2. const ice = Array.from({ length: ICE }, () => ({
3. const fog = Array.from({ length: Math.max(3, Math.round(quality.fogSprites * 0.6)) }, (_, i) => ({

Source conditions: []
Related files: ../core/scroll.js, ../core/quality.js, ./sprites.js

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-9dcec85ef60c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-9dcec85ef60c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
export function createSnowfield (canvas, storm) {
  const ctx = canvas.getContext('2d', { alpha: true })
  let w = 0
  let h = 0

  const FLAKES = Math.round(quality.ash * 1.6)
  const ICE = Math.round(quality.ash * 0.5)

  const flakes = Array.from({ length: FLAKES }, () => ({
    x: Math.random(), y: Math.random(),
    depth: rand(0.35, 1), // far flakes: small, slow, dim
    size: 0, speed: 0, phase: rand(0, TAU), alpha: rand(0.35, 0.9),
  }))
  for (const f of flakes) {
    f.size = 2.5 + f.depth * 7
    f.speed = 0.03 + f.depth * 0.09
  }

  const ice = Array.from({ length: ICE }, () => ({
    x: Math.random(), y: Math.random(),
    drift: rand(-0.008, 0.008), rise: rand(-0.012, 0.006),
    phase: rand(0, TAU), twinkle: rand(2.5, 6),
  }))

  const fog = Array.from({ length: Math.max(3, Math.round(quality.fogSprites * 0.6)) }, (_, i) => ({
    x: Math.random(), y: rand(0.1, 0.9),
    scale: rand(1.3, 2.6), speed: rand(0.012, 0.03) * (i % 2 ? 1 : -1),
    phase: rand(0, TAU),
  }))

```

## Customization
- `speed: 0`
- `speed = 0.03 + f.depth * 0.09`
- `speed: rand(0.012`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: [{"test":"Reduced-motion insertBefore exception source diagnosis","status":"blocked-source","errors":[{"message":"Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.","stack":"NotFoundError: Failed to execute 'insertBefore' on 'Node': The node before which the new node is to be inserted is not a child of this node.\n    at buildJon (http://127.0.0.1:4173/p/GoT-main/_build/module-index.html-0.js:9250:17)\n    at http://127.0.0.1:4173/p/GoT-main/_build/module-index.html-0.js:10357:11"}],"evidence":{"jonVeilParent":"jon-viewport","jonShakeChildren":["","jon-cold","jon-flash",""],"worldVeilParent":"world-viewport","danyVeilParent":"dany-viewport"}}]

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-9dcec85ef60c/SKILL.md).
