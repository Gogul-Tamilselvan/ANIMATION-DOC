# .word visual treatment

ID: fx-8eae8acc7cd8

## Visual preview
[Open the original live scene](/p/-paradise-main/). Trigger: Static source visual treatment (no animation implied). Target: .word. Status: target absent in tested states.

## Description
Source CSS behavior for .word. transform: scaleY(1.18); transform-origin: 50% 0; mask-image: url("/media/logo-wear.png"); mask-image: url("/media/logo-wear.png")

Record type: static visual technique. Category: Visual treatments / Static visual techniques.

## Original source and attribution
[-paradise-main/src/components/CinematicText.module.css:162](../source-references/-paradise-main/src/components/CinematicText.module.css) (through line 173). Original project metadata and licensing files are retained in source-references/-paradise-main. No new license is granted for source, brands, fonts or media.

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
1. transform: scaleY(1.18)
2. transform-origin: 50% 0
3. mask-image: url("/media/logo-wear.png")
4. mask-image: url("/media/logo-wear.png")

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-8eae8acc7cd8/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-8eae8acc7cd8/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.word {
  display: flex;
  /* The key art is taller and narrower than the cut — stretch vertically. */
  transform: scaleY(1.18);
  transform-origin: 50% 0;
  margin-bottom: 0.16em; /* reserve the stretched height in layout */
  /* Worn-print texture: speckled alpha mask, scaled with the type. */
  -webkit-mask-image: url("/media/logo-wear.png");
  mask-image: url("/media/logo-wear.png");
  -webkit-mask-size: 4.2em;
  mask-size: 4.2em;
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
[Use the reproduction skill](../skills/fx-8eae8acc7cd8/SKILL.md).
