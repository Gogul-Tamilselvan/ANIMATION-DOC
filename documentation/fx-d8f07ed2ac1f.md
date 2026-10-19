# Keyframes: heat Shimmer

ID: fx-d8f07ed2ac1f

## Visual preview
[Open the original live scene](/p/Bahubali-main/). Trigger: CSS animation applied by the listed source selector(s). Target: .finale-heat. Status: target absent in tested states.

## Description
Original CSS keyframe sequence heatShimmer. Preserve its transform/opacity stops and all source timing variants.

Record type: keyframe animation. Category: Visual treatments / Visual techniques.

## Original source and attribution
[Bahubali-main/src/app/globals.css:1318](../source-references/Bahubali-main/src/app/globals.css) (through line 1326). Original project metadata and licensing files are retained in source-references/Bahubali-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Bahubali-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Bahubali-main, source-references/Bahubali-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "gsap": "^3.15.0",
  "lenis": "^1.3.25",
  "next": "16.2.10",
  "react": "19.2.4",
  "react-dom": "19.2.4"
}
```

## Animation breakdown
1. transform: translateY(0) scaleY(1)
2. transform: translateY(-2%) scaleY(1.03)
3. Exact keyframe stops: 0%,
  100% {
    transform: translateY(0) scaleY(1);
  }
  50% {
    transform: translateY(-2%) scaleY(1.03);
  }

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-d8f07ed2ac1f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-d8f07ed2ac1f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
@keyframes heatShimmer {
  0%,
  100% {
    transform: translateY(0) scaleY(1);
  }
  50% {
    transform: translateY(-2%) scaleY(1.03);
  }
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
[Use the reproduction skill](../skills/fx-d8f07ed2ac1f/SKILL.md).
