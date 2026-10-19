# .fill transition

ID: fx-4bfb1c5bfc9e

## Visual preview
[Open the original live scene](/p/-Gireesh-Portfolio-master/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .fill. Status: target absent in tested states.

## Description
Source CSS behavior for .fill. transform: translate(-50%, 0) scale(0); transition: transform 0.55s var(--ease-out-expo)

Record type: motion / transition. Category: Visual treatments / Visual techniques.

## Original source and attribution
[-Gireesh-Portfolio-master/components/ui/Button.module.css:28](../source-references/-Gireesh-Portfolio-master/components/ui/Button.module.css) (through line 39). Original project metadata and licensing files are retained in source-references/-Gireesh-Portfolio-master. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/-Gireesh-Portfolio-master/ on the library server. To reuse the exact scene in another site, copy public/projects/-Gireesh-Portfolio-master, source-references/-Gireesh-Portfolio-master, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.26",
  "next": "16.3.0",
  "react": "19.2.8",
  "react-dom": "19.2.8",
  "three": "^0.185.1"
}
```

## Animation breakdown
1. transform: translate(-50%, 0) scale(0)
2. transition: transform 0.55s var(--ease-out-expo)

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-4bfb1c5bfc9e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-4bfb1c5bfc9e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.fill {
  position: absolute;
  left: 50%;
  top: 100%;
  width: 220%;
  aspect-ratio: 1;
  border-radius: 50%;
  background: var(--btn-fill);
  transform: translate(-50%, 0) scale(0);
  transition: transform 0.55s var(--ease-out-expo);
  z-index: 0;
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

Dynamic route requires parameters: app/work/[slug]/page.tsx
Next server behavior uses a browser adapter; Declared next/font/google families, weights, styles and CSS variables are restored from local licensed Fontsource files. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-4bfb1c5bfc9e/SKILL.md).
