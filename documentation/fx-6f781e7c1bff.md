# .gjbn:has(.gjbn ph gold.is past:not(.is out)) .gjbn bangle.is focus > div, .gjbn.is settled .gjbn bangle s.is focus > div transition

ID: fx-6f781e7c1bff

## Visual preview
[Open the original live scene](/p/geetha-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .gjbn:has(.gjbn__ph--gold.is-past:not(.is-out)) .gjbn__bangle.is-focus > div,
.gjbn.is-settled .gjbn__bangle--s.is-focus > div. Status: target absent in tested states.

## Description
Source CSS behavior for .gjbn:has(.gjbn__ph--gold.is-past:not(.is-out)) .gjbn__bangle.is-focus > div,
.gjbn.is-settled .gjbn__bangle--s.is-focus > div. transition: scale 0.6s cubic-bezier(0.22, 1, 0.36, 1)

Record type: interaction state. Category: Hover & state / Hover & controls.

## Original source and attribution
[geetha-main/css/bangles.css:245](../source-references/geetha-main/css/bangles.css) (through line 246). Original project metadata and licensing files are retained in source-references/geetha-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/geetha-main/ on the library server. To reuse the exact scene in another site, copy public/projects/geetha-main, source-references/geetha-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. transition: scale 0.6s cubic-bezier(0.22, 1, 0.36, 1)

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/hover-state/fx-6f781e7c1bff/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/hover-state/fx-6f781e7c1bff/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.gjbn:has(.gjbn__ph--gold.is-past:not(.is-out)) .gjbn__bangle.is-focus > div,
.gjbn.is-settled .gjbn__bangle--s.is-focus > div { scale: 1.035; transition: scale 0.6s cubic-bezier(0.22, 1, 0.36, 1); }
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
[Use the reproduction skill](../skills/fx-6f781e7c1bff/SKILL.md).
