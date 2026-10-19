# .js .gjo [data rv], .js .gjo .gjo chip, .js .gjo .gjo banner img img, .js .gjo .gjo d media img transition

ID: fx-cef4e7d6b608

## Visual preview
[Open the original live scene](/p/geetha-main/). Trigger: Source class, state, viewport condition, or CSS animation. Target: .js .gjo [data-rv],
  .js .gjo .gjo__chip,
  .js .gjo .gjo__banner-img img,
  .js .gjo .gjo__d-media img. Status: computed state change observed.

## Description
Source CSS behavior for .js .gjo [data-rv],
  .js .gjo .gjo__chip,
  .js .gjo .gjo__banner-img img,
  .js .gjo .gjo__d-media img. transition: opacity 0.6s ease !important; transform: none !important; animation: none !important

Record type: motion / transition. Category: Images & media / Image & video.

## Original source and attribution
[geetha-main/css/offer.css:538](../source-references/geetha-main/css/offer.css) (through line 541). Original project metadata and licensing files are retained in source-references/geetha-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/geetha-main/ on the library server. To reuse the exact scene in another site, copy public/projects/geetha-main, source-references/geetha-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. @media (prefers-reduced-motion: reduce)
2. transition: opacity 0.6s ease !important
3. transform: none !important
4. animation: none !important

Source conditions: ["@media (prefers-reduced-motion: reduce)"]
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/images-media/fx-cef4e7d6b608/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-cef4e7d6b608/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.js .gjo [data-rv],
  .js .gjo .gjo__chip,
  .js .gjo .gjo__banner-img img,
  .js .gjo .gjo__d-media img { transition: opacity 0.6s ease !important; transform: none !important; animation: none !important; }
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
[Use the reproduction skill](../skills/fx-cef4e7d6b608/SKILL.md).
