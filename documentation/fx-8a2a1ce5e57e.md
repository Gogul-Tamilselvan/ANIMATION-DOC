# .polaroid place:hover .polaroid card state interaction

ID: fx-8a2a1ce5e57e

## Visual preview
[Open the original live scene](/p/Enigma-main/). Trigger: Hover. Target: .polaroid-place:hover .polaroid-card. Status: target found · motion unverified.

## Description
Source CSS behavior for .polaroid-place:hover .polaroid-card. transform: rotate(calc(var(--rot, 0deg) * 0.4)) translateY(-6px)

Record type: interaction state. Category: 3D & perspective / Cards & spatial layouts.

## Original source and attribution
[Enigma-main/src/app/globals.css:600](../source-references/Enigma-main/src/app/globals.css) (through line 605). Original project metadata and licensing files are retained in source-references/Enigma-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Enigma-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Enigma-main, source-references/Enigma-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "framer-motion": "^12.9.0",
  "lenis": "^1.2.3",
  "next": "^15.3.0",
  "react": "^19.1.0",
  "react-dom": "^19.1.0"
}
```

## Animation breakdown
1. @layer components
2. transform: rotate(calc(var(--rot, 0deg) * 0.4)) translateY(-6px)

Source conditions: ["@layer components"]
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/3d-perspective/fx-8a2a1ce5e57e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-8a2a1ce5e57e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.polaroid-place:hover .polaroid-card {
    transform: rotate(calc(var(--rot, 0deg) * 0.4)) translateY(-6px);
    box-shadow:
      0 1px 1px rgba(38, 32, 22, 0.18),
      0 20px 30px -14px rgba(38, 32, 22, 0.42);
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

Next server behavior uses a browser adapter; next/font classes use fallback fonts. Server-only operations are unavailable.

No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-8a2a1ce5e57e/SKILL.md).
