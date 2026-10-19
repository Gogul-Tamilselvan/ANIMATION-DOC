# shop · toast

ID: fx-3f2e32b89bcb

## Visual preview
[Open the original live scene](/p/Mahira-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
shop · toast. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[Mahira-main/js/shop.js:673](../source-references/Mahira-main/js/shop.js) (through line 682). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, SVG

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. if (!reduced && window.gsap) gsap.fromTo(t, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'luxOut' });
2. if (!reduced && window.gsap) gsap.to(t, { y: 10, opacity: 0, duration: 0.35, onComplete: function () { t.remove(); } });

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-3f2e32b89bcb/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-3f2e32b89bcb/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function toast(msg) {
    var t = mk('div', 'sh-toast', esc(msg));
    document.body.appendChild(t);
    if (!reduced && window.gsap) gsap.fromTo(t, { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, ease: 'luxOut' });
    setTimeout(function () {
      if (!reduced && window.gsap) gsap.to(t, { y: 10, opacity: 0, duration: 0.35, onComplete: function () { t.remove(); } });
      else t.remove();
    }, 1800);
  }

```

## Customization
- `duration: 0.4`
- `ease: 'luxOut' `
- `duration: 0.35`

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
[Use the reproduction skill](../skills/fx-3f2e32b89bcb/SKILL.md).
