# .wk-detail interaction

ID: fx-39e6ce0eb92d

## Visual preview
[Open the original live scene](/p/Software-Developer-main/). Trigger: Element state or property change. Target: .wk-detail. Status: target found · motion unverified.

## Description
Original CSS interaction for .wk-detail.

Record type: motion / transition. Category: Transitions / CSS transitions.

## Original source and attribution
[Software-Developer-main/styles.css:2240](../source-references/Software-Developer-main/styles.css) (through line 2257). Original project metadata and licensing files are retained in source-references/Software-Developer-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Software-Developer-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Software-Developer-main, source-references/Software-Developer-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. .wk-detail { position: absolute;
  inset: 0;
  z-index: 50;
  visibility: hidden;
  opacity: 0;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 3svh;
  background:
    radial-gradient(62% 24% at 50% 103%, #5c0f08 0%, rgba(30, 4, 2, 0) 70%),
    #060202;
  transition: opacity 0.3s var(--ease-soft), visibility 0s linear 0.3s; }

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/transitions/fx-39e6ce0eb92d/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/transitions/fx-39e6ce0eb92d/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.wk-detail { position: absolute;
  inset: 0;
  z-index: 50;
  visibility: hidden;
  opacity: 0;
  display: grid;
  place-items: center;
  align-content: center;
  gap: 3svh;
  background:
    radial-gradient(62% 24% at 50% 103%, #5c0f08 0%, rgba(30, 4, 2, 0) 70%),
    #060202;
  transition: opacity 0.3s var(--ease-soft), visibility 0s linear 0.3s; }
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
[Use the reproduction skill](../skills/fx-39e6ce0eb92d/SKILL.md).
