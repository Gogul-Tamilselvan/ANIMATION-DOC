# .gw card:hover, .gw card:focus visible state interaction

ID: fx-fa18cd3a63de

## Visual preview
[Open the original live scene](/p/Ghost-Rider--main/). Trigger: Hover. Target: .gw-card:hover,
.gw-card:focus-visible. Status: target found · motion unverified.

## Description
Source CSS behavior for .gw-card:hover,
.gw-card:focus-visible. transform: scale(1.028)

Record type: interaction state. Category: 3D & perspective / Cards & spatial layouts.

## Original source and attribution
[Ghost-Rider--main/styles/main.css:967](../source-references/Ghost-Rider--main/styles/main.css) (through line 973). Original project metadata and licensing files are retained in source-references/Ghost-Rider--main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Ghost-Rider--main/ on the library server. To reuse the exact scene in another site, copy public/projects/Ghost-Rider--main, source-references/Ghost-Rider--main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. transform: scale(1.028)

Source conditions: []
Related files: js/main.js

## Reusable implementation
[Context player](../animations/3d-perspective/fx-fa18cd3a63de/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/3d-perspective/fx-fa18cd3a63de/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.gw-card:hover,
.gw-card:focus-visible {
  transform: scale(1.028);
  border-color: rgba(255, 122, 26, 0.5);
  box-shadow: 0 26px 70px rgba(0, 0, 0, 0.7), 0 0 40px rgba(255, 122, 26, 0.12);
  outline: none;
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
[Use the reproduction skill](../skills/fx-fa18cd3a63de/SKILL.md).
