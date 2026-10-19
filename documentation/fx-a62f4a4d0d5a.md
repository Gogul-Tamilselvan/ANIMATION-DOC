# scenes · dome Motion

ID: fx-a62f4a4d0d5a

## Visual preview
[Open the original live scene](/p/hidden-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
scenes · dome Motion. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: static visual technique. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[hidden-main/scenes.js:100](../source-references/hidden-main/scenes.js) (through line 115). Original project metadata and licensing files are retained in source-references/hidden-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/hidden-main/ on the library server. To reuse the exact scene in another site, copy public/projects/hidden-main, source-references/hidden-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. const centre = lerp(start, vh / 2, t);
2. dome.style.transform = `translate3d(-50%, ${(centre - size / 2).toFixed(1)}px, 0) scale(${lerp(1, cover, t).toFixed(4)})`;

Source conditions: []
Related files: ./catalogue.js, ./logic.js

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-a62f4a4d0d5a/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-a62f4a4d0d5a/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function domeMotion(dome, { peek = .3 } = {}) {
  let size = 0, cover = 1;
  return {
    setup() {
      size = vw > vh ? Math.min(vw * .62, vh * 1.05) : vw * .94;
      dome.style.width = dome.style.height = `${size}px`;
      cover = (Math.hypot(vw / 2, vh / 2) * 2.08) / size;
    },
    apply(t) {
      const start = vh - size * peek + size / 2;
      const centre = lerp(start, vh / 2, t);
      dome.style.transform = `translate3d(-50%, ${(centre - size / 2).toFixed(1)}px, 0) scale(${lerp(1, cover, t).toFixed(4)})`;
    }
  };
}

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: [{"status":"blocked","errors":[],"evidence":null}]

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-a62f4a4d0d5a/SKILL.md).
