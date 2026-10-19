# .reveal.is-in interaction

ID: fx-e2f8b269bbcf

## Visual preview
[Open the original live scene](/p/radhimaa-main/). Trigger: Hover/focus/state change. Target: .reveal.is-in. Status: target found · motion unverified.

## Description
Original CSS interaction for .reveal.is-in.

Record type: motion / transition. Category: Hover & state / Hover and state interactions.

## Original source and attribution
[radhimaa-main/assets/css/hero.css:815](../source-references/radhimaa-main/assets/css/hero.css) (through line 825). Original project metadata and licensing files are retained in source-references/radhimaa-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/radhimaa-main/ on the library server. To reuse the exact scene in another site, copy public/projects/radhimaa-main, source-references/radhimaa-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. .reveal.is-in { opacity: 1;
  transform: translate3d(0, 0, 0);
  filter: blur(0px);
  transition:
    opacity 1100ms cubic-bezier(.26, 0, .26, 1),
    filter 1100ms cubic-bezier(.26, 0, .26, 1),
    transform 1300ms cubic-bezier(.16, .8, .26, 1); }

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/hover-state/fx-e2f8b269bbcf/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/hover-state/fx-e2f8b269bbcf/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.reveal.is-in { opacity: 1;
  transform: translate3d(0, 0, 0);
  filter: blur(0px);
  transition:
    opacity 1100ms cubic-bezier(.26, 0, .26, 1),
    filter 1100ms cubic-bezier(.26, 0, .26, 1),
    transform 1300ms cubic-bezier(.16, .8, .26, 1); }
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
[Use the reproduction skill](../skills/fx-e2f8b269bbcf/SKILL.md).
