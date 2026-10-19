# #stay finder visual treatment

ID: fx-5b1e4bef37d4

## Visual preview
[Open the original live scene](/p/hidden-main/). Trigger: Scroll position / viewport progression. Target: #stay-finder. Status: target absent in tested states.

## Description
Visual treatment for #stay-finder. display:grid;grid-template-columns:minmax(220px,1.5fr) repeat(2,minmax(150px,1fr)) minmax(118px,.7fr) minmax(170px,.95fr);gap:16px;align-items:stretch;background:var(--red);color:var(--cream);border:1px solid #774353;border-radius:18px;padding:40px;margin-top:100px;box-shadow:0 18px 45px #4b0b1b14;scroll-margin-top:110px

Record type: static visual technique. Category: Scroll & storytelling / Scroll-based animations.

## Original source and attribution
[hidden-main/reference-layout.css:7](../source-references/hidden-main/reference-layout.css) (through line 10). Original project metadata and licensing files are retained in source-references/hidden-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/hidden-main/ on the library server. To reuse the exact scene in another site, copy public/projects/hidden-main, source-references/hidden-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. grid-template-columns:minmax(220px,1.5fr) repeat(2,minmax(150px,1fr)) minmax(118px,.7fr) minmax(170px,.95fr);
2. box-shadow:0 18px 45px #4b0b1b14;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/scroll-storytelling/fx-5b1e4bef37d4/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/scroll-storytelling/fx-5b1e4bef37d4/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


/* Stay finder: a clear, tactile search panel with stable high contrast. */
#stay-finder{display:grid;grid-template-columns:minmax(220px,1.5fr) repeat(2,minmax(150px,1fr)) minmax(118px,.7fr) minmax(170px,.95fr);gap:16px;align-items:stretch;background:var(--red);color:var(--cream);border:1px solid #774353;border-radius:18px;padding:40px;margin-top:100px;box-shadow:0 18px 45px #4b0b1b14;scroll-margin-top:110px}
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
[Use the reproduction skill](../skills/fx-5b1e4bef37d4/SKILL.md).
