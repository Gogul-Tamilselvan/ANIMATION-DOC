# fin · rewind

ID: fx-755a4a5fdd1c

## Visual preview
[Open the original live scene](/p/GIRL-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
Closing scene with staggered typography, magnetic links, and cinematic rewind. fin · rewind. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Pointer & physics / Button and cursor effects.

## Original source and attribution
[GIRL-main/fin.js:180](../source-references/GIRL-main/fin.js) (through line 193). Original project metadata and licensing files are retained in source-references/GIRL-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
requestAnimationFrame

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/GIRL-main/ on the library server. To reuse the exact scene in another site, copy public/projects/GIRL-main, source-references/GIRL-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. function rewind(to, dur) {
    if (reduce) { scrollTo(0, to); return; }
    var from = scrollY, t0 = performance.now(), my2 = ++animId;
    (function tick(now) {
      if (my2 !== animId) return;
      var t = clamp((now - t0) / dur, 0, 1);
      var e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      scrollTo(0, from + (to - from) * e);
      if (t < 1) requestAnimationFrame(tick);
    })(t0);
  }
  addEventListener('wheel', function(){ animId++; }, { passive: true });
  addEventListener('touchmove', function(){ animId++; }, { passive: true });

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-755a4a5fdd1c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-755a4a5fdd1c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function rewind(to, dur) {
    if (reduce) { scrollTo(0, to); return; }
    var from = scrollY, t0 = performance.now(), my2 = ++animId;
    (function tick(now) {
      if (my2 !== animId) return;
      var t = clamp((now - t0) / dur, 0, 1);
      var e = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      scrollTo(0, from + (to - from) * e);
      if (t < 1) requestAnimationFrame(tick);
    })(t0);
  }
  addEventListener('wheel', function(){ animId++; }, { passive: true });
  addEventListener('touchmove', function(){ animId++; }, { passive: true });

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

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
[Use the reproduction skill](../skills/fx-755a4a5fdd1c/SKILL.md).
