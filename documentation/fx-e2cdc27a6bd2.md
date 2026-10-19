# // LAYOUT position: sticky; top: 0; // VISUAL background color: $main Color; border top: 2px solid $op White Color; // EFFECTS tra visual treatment

ID: fx-e2cdc27a6bd2

## Visual preview
[Open the original live scene](/p/Minimalistic-main/). Trigger: Mount, timeline, or component state. Target: // LAYOUT
	position: sticky;
	top: 0;

	// VISUAL
	background-color: $mainColor;
	border-top: 2px solid $opWhiteColor;

	// EFFECTS
	transform: none !important;
	will-change: auto !important;

	// SIZE
	@include adaptiveValue('padding-top', 24, 20);

	&:not(:last-child). Status: target absent in tested states.

## Description
Visual treatment for // LAYOUT
	position: sticky;
	top: 0;

	// VISUAL
	background-color: $mainColor;
	border-top: 2px solid $opWhiteColor;

	// EFFECTS
	transform: none !important;
	will-change: auto !important;

	// SIZE
	@include adaptiveValue('padding-top', 24, 20);

	&:not(:last-child). // SIZE @include adaptiveValue('padding-bottom', 48, 35);

Record type: scroll layout technique. Category: Layouts & cards / Cards, grids, and layout transitions.

## Original source and attribution
[Minimalistic-main/src/components/pages/index/index.scss:130](../source-references/Minimalistic-main/src/components/pages/index/index.scss) (through line 149). Original project metadata and licensing files are retained in source-references/Minimalistic-main. No new license is granted for source, brands, fonts or media.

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
1. // SIZE
		@include adaptiveValue('padding-bottom', 48, 35);

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/layouts-cards/fx-e2cdc27a6bd2/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/layouts-cards/fx-e2cdc27a6bd2/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css

	// LAYOUT
	position: sticky;
	top: 0;

	// VISUAL
	background-color: $mainColor;
	border-top: 2px solid $opWhiteColor;

	// EFFECTS
	transform: none !important;
	will-change: auto !important;

	// SIZE
	@include adaptiveValue('padding-top', 24, 20);

	&:not(:last-child) {
		// SIZE
		@include adaptiveValue('padding-bottom', 48, 35);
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
[Use the reproduction skill](../skills/fx-e2cdc27a6bd2/SKILL.md).
