# .k cap h3 visual treatment

ID: fx-a06a8d1bf2ce

## Visual preview
[Open the original live scene](/p/Mahira-main/order.html). Trigger: Mount, timeline, or component state. Target: .k-cap h3. Status: target visible on alternate route · motion unverified.

## Description
Visual treatment for .k-cap h3. font-family: var(--serif); font-weight: 500; font-size: clamp(12px, 1.46cqw, 26px); letter-spacing: 0.035em; line-height: 1.16; text-transform: uppercase; color: #f2ecdc; margin-bottom: 0.5cqw;

Record type: static visual technique. Category: Typography / Text and typography animations.

## Original source and attribution
[Mahira-main/css/styles.css:1449](../source-references/Mahira-main/css/styles.css) (through line 1457). Original project metadata and licensing files are retained in source-references/Mahira-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Mahira-main/order.html on the library server. To reuse the exact scene in another site, copy public/projects/Mahira-main, source-references/Mahira-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. text-transform: uppercase;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-a06a8d1bf2ce/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-a06a8d1bf2ce/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css

.k-cap h3 {
  font-family: var(--serif); font-weight: 500;
  font-size: clamp(12px, 1.46cqw, 26px);
  letter-spacing: 0.035em; line-height: 1.16;
  text-transform: uppercase;
  color: #f2ecdc;
  margin-bottom: 0.5cqw;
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
[Use the reproduction skill](../skills/fx-a06a8d1bf2ce/SKILL.md).
