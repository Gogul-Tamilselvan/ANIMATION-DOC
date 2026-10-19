# .reveals on [data reveal] visual treatment

ID: fx-1de5ab2b128e

## Visual preview
[Open the original live scene](/p/hidden-main/). Trigger: Mount, timeline, or component state. Target: .reveals-on [data-reveal]. Status: target animation API observed.

## Description
Visual treatment for .reveals-on [data-reveal]. opacity:0;transition:opacity .9s var(--ease-out),translate 1.15s var(--ease-out),scale 1.15s var(--ease-out),filter .9s var(--ease-out),clip-path 1.3s var(--ease-out),transform .6s var(--ease-out);transition-delay:calc(var(--i,0) * 95ms)

Record type: motion or transition. Category: Shapes & SVG / SVG and shape animations.

## Original source and attribution
[hidden-main/experience.css:55](../source-references/hidden-main/experience.css) (through line 58). Original project metadata and licensing files are retained in source-references/hidden-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/hidden-main/ on the library server. To reuse the exact scene in another site, copy public/projects/hidden-main, source-references/hidden-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. opacity:0;
2. transition:opacity .9s var(--ease-out),translate 1.15s var(--ease-out),scale 1.15s var(--ease-out),filter .9s var(--ease-out),clip-path 1.3s var(--ease-out),transform .6s var(--ease-out);
3. transition-delay:calc(var(--i,0) * 95ms)

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/shapes-svg/fx-1de5ab2b128e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/shapes-svg/fx-1de5ab2b128e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


/* Reveals: everything arrives on scroll */
.reveals-on [data-reveal]{opacity:0;transition:opacity .9s var(--ease-out),translate 1.15s var(--ease-out),scale 1.15s var(--ease-out),filter .9s var(--ease-out),clip-path 1.3s var(--ease-out),transform .6s var(--ease-out);transition-delay:calc(var(--i,0) * 95ms)}
```

## Customization
- `delay:calc(var(--i`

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
[Use the reproduction skill](../skills/fx-1de5ab2b128e/SKILL.md).
