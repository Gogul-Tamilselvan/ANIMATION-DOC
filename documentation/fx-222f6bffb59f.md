# // The incoming copy is stacked out of flow directly over the outgoing one, // so the element's height never changes and nothing r visual treatment

ID: fx-222f6bffb59f

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/). Trigger: Mount, timeline, or component state. Target: // The incoming copy is stacked out of flow directly over the outgoing one,
	// so the element's height never changes and nothing reflows. It is fully
	// opaque so the label settles as an exact copy of what left.
	.block:nth-child(2). Status: target absent in tested states.

## Description
Visual treatment for // The incoming copy is stacked out of flow directly over the outgoing one,
	// so the element's height never changes and nothing reflows. It is fully
	// opaque so the label settles as an exact copy of what left.
	.block:nth-child(2). position: absolute; top: 0; left: 0; transform: translateY(100%);

Record type: static visual technique. Category: Typography / Text and typography animations.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/styles/style.scss:254](../source-references/jagadeeswar-reddy-kannam-main/src/styles/style.scss) (through line 264). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
SCSS, CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/jagadeeswar-reddy-kannam-main/ on the library server. To reuse the exact scene in another site, copy public/projects/jagadeeswar-reddy-kannam-main, source-references/jagadeeswar-reddy-kannam-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. transform: translateY(100%);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-222f6bffb59f/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-222f6bffb59f/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


	// The incoming copy is stacked out of flow directly over the outgoing one,
	// so the element's height never changes and nothing reflows. It is fully
	// opaque so the label settles as an exact copy of what left.
	.block:nth-child(2) {
		position: absolute;
		top: 0;
		left: 0;
		transform: translateY(100%);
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
[Use the reproduction skill](../skills/fx-222f6bffb59f/SKILL.md).
