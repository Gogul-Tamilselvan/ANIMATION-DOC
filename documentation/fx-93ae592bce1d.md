# .scene transition

ID: fx-93ae592bce1d

## Visual preview
[Open the original live scene](/p/-paradise-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .scene. Status: target absent in tested states.

## Description
Source CSS behavior for .scene. perspective: calc(var(--u) * 2.6); animation: bb-in var(--h-cube-dur, 2s) var(--ease) var(--h-cube-delay, 0.8s) both

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[-paradise-main/src/components/site/Billboard.module.css:2](../source-references/-paradise-main/src/components/site/Billboard.module.css) (through line 12). Original project metadata and licensing files are retained in source-references/-paradise-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/-paradise-main/ on the library server. To reuse the exact scene in another site, copy public/projects/-paradise-main, source-references/-paradise-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "next": "16.3.6",
  "react": "19.3.0",
  "react-dom": "19.3.0"
}
```

## Animation breakdown
1. perspective: calc(var(--u) * 2.6)
2. animation: bb-in var(--h-cube-dur, 2s) var(--ease) var(--h-cube-delay, 0.8s) both

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-93ae592bce1d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-93ae592bce1d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.scene {
  --u: 380px;
  position: relative;
  width: var(--u);
  height: calc(var(--u) * 1.56);
  /* Low, close camera near the front-right corner: both faces recede from
     it, like the concept (strong two-point perspective, looking up). */
  perspective: calc(var(--u) * 2.6);
  perspective-origin: 72% 96%;
  animation: bb-in var(--h-cube-dur, 2s) var(--ease) var(--h-cube-delay, 0.8s) both;
}
```

## Customization
- `--u: 380px`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.

Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-93ae592bce1d/SKILL.md).
