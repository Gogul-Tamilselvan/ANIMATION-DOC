# #mobile Nav visual treatment

ID: fx-2fed3e99c74c

## Visual preview
[Open the original live scene](/p/Mahira-main/cart.html). Trigger: Mount, timeline, or component state. Target: #mobileNav. Status: target visible on alternate route · motion unverified.

## Description
Visual treatment for #mobileNav. position: fixed; inset: 0; z-index: 120; display: flex; flex-direction: column; background: radial-gradient(120% 70% at 12% 0%, rgba(32, 58, 40, 0.96) 0%, transparent 62%), linear-gradient(168deg, #12261a 0%, #0c1810 62%, #0a140d 100%); padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left); opacity: 0; visibility: hidden; transition: opacity 0.42s var(--ease), visibility 0.42s;

Record type: motion or transition. Category: Visual treatments / Other visual effects.

## Original source and attribution
[Mahira-main/css/styles.css:530](../source-references/Mahira-main/css/styles.css) (through line 544). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/cart.html on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. radial-gradient(120% 70% at 12% 0%, rgba(32, 58, 40, 0.96) 0%, transparent 62%),
2. linear-gradient(168deg, #12261a 0%, #0c1810 62%, #0a140d 100%);
3. opacity: 0;
4. transition: opacity 0.42s var(--ease), visibility 0.42s;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-2fed3e99c74c/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-2fed3e99c74c/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


/* ============================================================
   MOBILE / TABLET NAVIGATION DRAWER
   ============================================================ */
#mobileNav {
  position: fixed; inset: 0; z-index: 120;
  display: flex; flex-direction: column;
  background:
    radial-gradient(120% 70% at 12% 0%, rgba(32, 58, 40, 0.96) 0%, transparent 62%),
    linear-gradient(168deg, #12261a 0%, #0c1810 62%, #0a140d 100%);
  padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left);
  opacity: 0; visibility: hidden;
  transition: opacity 0.42s var(--ease), visibility 0.42s;
}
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
[Use the reproduction skill](../skills/fx-2fed3e99c74c/SKILL.md).
