# // QS Datepicker: hover on active day squares .qs datepicker .qs square:not(.qs empty):not(.qs disabled):not(.qs day):not(.qs acti interaction

ID: fx-f3d2aae5ce2a

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/component-datepicker.html). Trigger: Mount, timeline, or component state. Target: // QS Datepicker: hover on active day squares
.qs-datepicker .qs-square:not(.qs-empty):not(.qs-disabled):not(.qs-day):not(.qs-active):hover. Status: component interaction observed · variant unverified.

## Description
Interaction state for // QS Datepicker: hover on active day squares
.qs-datepicker .qs-square:not(.qs-empty):not(.qs-disabled):not(.qs-day):not(.qs-active):hover. background: orange;

Record type: interaction state. Category: Visual treatments / Other visual effects.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/components/forms/datepicker/datepicker.scss:360](../source-references/jagadeeswar-reddy-kannam-main/src/components/forms/datepicker/datepicker.scss) (through line 365). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
SCSS, CSS

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/jagadeeswar-reddy-kannam-main/component-datepicker.html on the library server. To reuse the exact scene in another site, copy public/projects/jagadeeswar-reddy-kannam-main, source-references/jagadeeswar-reddy-kannam-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. background: orange;

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-f3d2aae5ce2a/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-f3d2aae5ce2a/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```css


// QS Datepicker: hover on active day squares
.qs-datepicker .qs-square:not(.qs-empty):not(.qs-disabled):not(.qs-day):not(.qs-active):hover {
	background: orange;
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
[Use the reproduction skill](../skills/fx-f3d2aae5ce2a/SKILL.md).
