# .anim preloader visual treatment

ID: fx-c82e89d3fa5e

## Visual preview
[Open the original live scene](/p/Minimalistic-main/). Trigger: Mount, timeline, or component state. Target: .anim-preloader. Status: blocked.

## Description
Visual treatment for .anim-preloader. pointer-events: none; z-index: -1; position: fixed; width: 100%; height: 100%; top: 0; left: 0; display: flex; justify-content: center; align-items: center; transition: all 0.8s 0.3s;

Record type: motion or transition. Category: Visual treatments / Other visual effects.

## Original source and attribution
[Minimalistic-main/src/components/effects/preloader/preloader.scss:1](../source-references/Minimalistic-main/src/components/effects/preloader/preloader.scss) (through line 14). Original project metadata and licensing files are retained in source-references/Minimalistic-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
SCSS, CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Minimalistic-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Minimalistic-main, source-references/Minimalistic-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. transition: all 0.8s 0.3s;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-c82e89d3fa5e/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-c82e89d3fa5e/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css
/* Main block */
.anim-preloader {
	pointer-events: none;
	z-index: -1;
	position: fixed;
	width: 100%;
	height: 100%;
	top: 0;
	left: 0;
	display: flex;
	justify-content: center;
	align-items: center;
	transition: all 0.8s 0.3s;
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



Blockers: Fragment supplies only preload CSS; no source images or load-progress scene exists to drive a meaningful standalone sequence.

## AI reproduction
[Use the reproduction skill](../skills/fx-c82e89d3fa5e/SKILL.md).
