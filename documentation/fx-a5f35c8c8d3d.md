# main · swap Panel

ID: fx-a5f35c8c8d3d

## Visual preview
[Open the original live scene](/p/Mahira-main/). Trigger: Mount, timeline, or component state. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
main · swap Panel. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: Navigation & overlays / Navigation and menu animations.

## Original source and attribution
[Mahira-main/js/main.js:902](../source-references/Mahira-main/js/main.js) (through line 920). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, SVG

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. gsap.fromTo(el, { xPercent: dir > 0 ? 100 : -100, opacity: 0 },
2. { xPercent: 0, opacity: 1, duration: 0.5, ease: 'luxIO' });
3. gsap.fromTo($$('.mn-item', el), { y: 18, opacity: 0 },
4. { y: 0, opacity: 1, duration: 0.46, ease: 'luxOut', stagger: 0.045, delay: 0.1 });
5. gsap.to(old, {
6. xPercent: dir > 0 ? -30 : 30, opacity: 0, duration: 0.42, ease: 'luxIO',

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/navigation-overlays/fx-a5f35c8c8d3d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/navigation-overlays/fx-a5f35c8c8d3d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
  function swapPanel(dir) {
    var data = stack[stack.length - 1];
    var el = buildPanel(data);
    mnStage.appendChild(el);
    var old = curPanel;
    curPanel = el;
    updateTop();
    if (reduced || !window.gsap) { if (old) old.remove(); return; }
    gsap.fromTo(el, { xPercent: dir > 0 ? 100 : -100, opacity: 0 },
      { xPercent: 0, opacity: 1, duration: 0.5, ease: 'luxIO' });
    gsap.fromTo($$('.mn-item', el), { y: 18, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.46, ease: 'luxOut', stagger: 0.045, delay: 0.1 });
    if (old) {
      gsap.to(old, {
        xPercent: dir > 0 ? -30 : 30, opacity: 0, duration: 0.42, ease: 'luxIO',
        onComplete: function () { old.remove(); }
      });
    }
  }
```

## Customization
- `duration: 0.5`
- `ease: 'luxIO' `
- `duration: 0.46`
- `ease: 'luxOut'`
- `stagger: 0.045`
- `delay: 0.1 `
- `duration: 0.42`
- `ease: 'luxIO'`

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
[Use the reproduction skill](../skills/fx-a5f35c8c8d3d/SKILL.md).
