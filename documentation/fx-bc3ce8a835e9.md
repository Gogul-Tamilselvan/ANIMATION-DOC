# .chrono.is portrait .yr tag state interaction

ID: fx-bc3ce8a835e9

## Visual preview
[Open the original live scene](/p/cinematic-portofilo-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .chrono.is-portrait .yr-tag. Status: target absent in tested states.

## Description
Source CSS behavior for .chrono.is-portrait .yr-tag. transform: translate(-50%, -50%) scale(calc(.9 + .18 * var(--near, 0))); opacity: calc(var(--in, 0) * (.42 + .58 * var(--near, 0)))

Record type: motion / transition. Category: Hover & state / Hover & controls.

## Original source and attribution
[cinematic-portofilo-main/src/styles/chrono.css:324](../source-references/cinematic-portofilo-main/src/styles/chrono.css) (through line 331). Original project metadata and licensing files are retained in source-references/cinematic-portofilo-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/cinematic-portofilo-main/ on the library server. To reuse the exact scene in another site, copy public/projects/cinematic-portofilo-main, source-references/cinematic-portofilo-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. transform: translate(-50%, -50%) scale(calc(.9 + .18 * var(--near, 0)))
2. opacity: calc(var(--in, 0) * (.42 + .58 * var(--near, 0)))

Source conditions: []
Related files: src/scene3/chrono.js

## Reusable implementation
[Context player](../animations/hover-state/fx-bc3ce8a835e9/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/hover-state/fx-bc3ce8a835e9/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.chrono.is-portrait .yr-tag {
  transform: translate(-50%, -50%) scale(calc(.9 + .18 * var(--near, 0)));
  padding: 10px 14px;
  margin: -10px -14px;
  pointer-events: auto;
  cursor: pointer;
  opacity: calc(var(--in, 0) * (.42 + .58 * var(--near, 0)));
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
[Use the reproduction skill](../skills/fx-bc3ce8a835e9/SKILL.md).
