# cursor · mouse Actions

ID: fx-f9a5c79abbc9

## Visual preview
[Open the original live scene](/p/Minimalistic-main/). Trigger: Pointer movement. Target: [data-anim-cursor]. Status: blocked.

## Description
Visual treatment for [data-anim-cursor]. if (e.type === 'mouseout') { cursor.style.opacity = 0 } else if (e.type === 'mousemove') { cursor.style.removeProperty('opacity') if ( e.target.closest('button') || e.target.closest('a') || e.target.closest('input') || (window.getComputedStyle(e.target).cursor !== 'none' && window.getComputedStyle(e.target).cursor !== 'default') ) { cursor.classList.add('--hover') } else { cursor.classList.remove('--hover') } } else if (e.type === 'mousedown') { 

Record type: static visual technique. Category: Pointer & physics / Button and cursor effects.

## Original source and attribution
[Minimalistic-main/src/components/effects/cursor/cursor.js:40](../source-references/Minimalistic-main/src/components/effects/cursor/cursor.js) (through line 82). Original project metadata and licensing files are retained in source-references/Minimalistic-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Minimalistic-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Minimalistic-main, source-references/Minimalistic-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. cursor.style.opacity = 0
2. cursor.style.removeProperty('opacity')
3. ? (cursorPointer.style.transform = `translate3d(${
4. ? (cursorShadow.style.transform = `translate3d(${

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-f9a5c79abbc9/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-f9a5c79abbc9/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
		function mouseActions(e) {
			if (e.type === 'mouseout') {
				cursor.style.opacity = 0
			} else if (e.type === 'mousemove') {
				cursor.style.removeProperty('opacity')
				if (
					e.target.closest('button') ||
					e.target.closest('a') ||
					e.target.closest('input') ||
					(window.getComputedStyle(e.target).cursor !== 'none' &&
						window.getComputedStyle(e.target).cursor !== 'default')
				) {
					cursor.classList.add('--hover')
				} else {
					cursor.classList.remove('--hover')
				}
			} else if (e.type === 'mousedown') {
				cursor.classList.add('--active')
			} else if (e.type === 'mouseup') {
				cursor.classList.remove('--active')
			}
			cursorPointer
				? (cursorPointer.style.transform = `translate3d(${
						e.clientX - cursorPointerStyle.width / 2
				  }px, ${e.clientY - cursorPointerStyle.height / 2}px, 0)`)
				: null
			cursorShadow
				? (cursorShadow.style.transform = `translate3d(${
						e.clientX - cursorShadowStyle.width / 2
				  }px, ${e.clientY - cursorShadowStyle.height / 2}px, 0)`)
				: null
		}

		wrapper.addEventListener('mouseup', mouseActions)
		wrapper.addEventListener('mousedown', mouseActions)
		wrapper.addEventListener('mousemove', mouseActions)
		wrapper.addEventListener('mouseout', mouseActions)
	}
}
document.querySelector('[data-anim-cursor]')
	? window.addEventListener('load', customCursor)
	: null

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



Blockers: No standalone source HTML fragment or authored consuming markup is available for this module. Primary-page usage, when present, remains separate.

## AI reproduction
[Use the reproduction skill](../skills/fx-f9a5c79abbc9/SKILL.md).
