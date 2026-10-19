# .haze transition

ID: fx-f1f3a62ca96e

## Visual preview
[Open the original live scene](/p/-paradise-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .haze. Status: target absent in tested states.

## Description
Source CSS behavior for .haze. animation: fade var(--h-image-dur, 1.4s) var(--ease) var(--h-image-delay, 0.2s) both

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[-paradise-main/src/components/site/CubeHero.module.css:10](../source-references/-paradise-main/src/components/site/CubeHero.module.css) (through line 20). Original project metadata and licensing files are retained in source-references/-paradise-main. No new license is granted for source, brands, fonts or media.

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
1. animation: fade var(--h-image-dur, 1.4s) var(--ease) var(--h-image-delay, 0.2s) both

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-f1f3a62ca96e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-f1f3a62ca96e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.haze {
  position: absolute;
  inset: 0;
  z-index: -2;
  background:
    radial-gradient(ellipse 45% 40% at 72% 58%, rgba(170, 22, 22, 0.35), transparent 70%),
    radial-gradient(ellipse 22% 18% at 16% 86%, rgba(220, 40, 40, 0.28), transparent 70%),
    radial-gradient(ellipse 60% 50% at 30% 20%, rgba(60, 20, 20, 0.35), transparent 70%),
    linear-gradient(180deg, #0b0808 0%, #070606 60%, #0d0505 100%);
  animation: fade var(--h-image-dur, 1.4s) var(--ease) var(--h-image-delay, 0.2s) both;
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

Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-f1f3a62ca96e/SKILL.md).
