# .gjv card photo:hover img, .gjv card photo:focus within img state interaction

ID: fx-eb0c5b7ccca2

## Visual preview
[Open the original live scene](/p/geetha-main/). Trigger: Hover. Target: .gjv__card--photo:hover img, .gjv__card--photo:focus-within img. Status: computed state change observed.

## Description
Source CSS behavior for .gjv__card--photo:hover img, .gjv__card--photo:focus-within img. animation-play-state: paused; transform: rotateX(10deg) rotateY(-4deg) translateY(-10px) scale(1.015)

Record type: interaction state. Category: Images & media / Image & video.

## Original source and attribution
[geetha-main/css/store.css:224](../source-references/geetha-main/css/store.css) (through line 227). Original project metadata and licensing files are retained in source-references/geetha-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/geetha-main/ on the library server. To reuse the exact scene in another site, copy public/projects/geetha-main, source-references/geetha-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{}
```

## Animation breakdown
1. animation-play-state: paused
2. transform: rotateX(10deg) rotateY(-4deg) translateY(-10px) scale(1.015)

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/images-media/fx-eb0c5b7ccca2/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-eb0c5b7ccca2/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
.gjv__card--photo:hover img, .gjv__card--photo:focus-within img {
  animation-play-state: paused;
  transform: rotateX(10deg) rotateY(-4deg) translateY(-10px) scale(1.015);
}
```

## Customization
- `--photo:hover img, .gjv__card--photo:focus-within img {`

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
[Use the reproduction skill](../skills/fx-eb0c5b7ccca2/SKILL.md).
