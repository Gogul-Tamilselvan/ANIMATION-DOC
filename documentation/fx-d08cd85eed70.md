# Pointer-origin click ripple controller

ID: fx-d08cd85eed70

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/component-ripple.html). Trigger: Click. Target: [data-anim-ripple]. Status: component interaction observed · variant unverified.

## Description
Inserts a circular span at the exact click position. Diameter equals the larger button dimension; computed CSS animation duration determines removal.

Record type: motion or transition. Category: Pointer & physics / Button and cursor effects.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/components/effects/ripple/ripple.js:1](../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/ripple/ripple.js) (through line 56). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/jagadeeswar-reddy-kannam-main/component-ripple.html on the library server. To reuse the exact scene in another site, copy public/projects/jagadeeswar-reddy-kannam-main, source-references/jagadeeswar-reddy-kannam-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. const radius = diameter / 2
2. ripple.style.width = ripple.style.height = `${diameter}px`
3. e.pageX - (button.getBoundingClientRect().left + scrollX) - radius
4. e.pageY - (button.getBoundingClientRect().top + scrollY) - radius
5. ripple.classList.add('--ripple')
6. // Get animation duration
7. setTimeout(() => {
8. // Function to get animation duration
9. const aDuration = window.getComputedStyle(ripple).animationDuration

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/pointer-physics/fx-d08cd85eed70/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/pointer-physics/fx-d08cd85eed70/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
// Connecting functionality
import { ANIM } from '@js/common/functions.js'

import './ripple.scss'

export function rippleEffect() {
	// Click event on the button
	document.addEventListener('click', function (e) {
		const targetItem = e.target
		if (targetItem.closest('[data-anim-ripple]')) {
			// Constants
			const button = targetItem.closest('[data-anim-ripple]')
			const ripple = document.createElement('span')
			const diameter = Math.max(button.clientWidth, button.clientHeight)
			const radius = diameter / 2

			// Element creation
			ripple.style.width = ripple.style.height = `${diameter}px`
			ripple.style.left = `${
				e.pageX - (button.getBoundingClientRect().left + scrollX) - radius
			}px`
			ripple.style.top = `${
				e.pageY - (button.getBoundingClientRect().top + scrollY) - radius
			}px`
			ripple.classList.add('--ripple')

			// Remove existing element (optional)
			button.dataset.ripple === 'once' && button.querySelector('--ripple')
				? button.querySelector('--ripple').remove()
				: null

			// Add element
			button.appendChild(ripple)

			// Get animation duration
			const timeOut = getAnimationDuration(ripple)

			// Remove element
			setTimeout(() => {
				ripple ? ripple.remove() : null
			}, timeOut)

			// Function to get animation duration
			function getAnimationDuration() {
				const aDuration = window.getComputedStyle(ripple).animationDuration
				return aDuration.includes('ms')
					? aDuration.replace('ms', '')
					: aDuration.replace('s', '') * 1000
			}
		}
	})
}
document.querySelector('[data-anim-ripple]')
	? window.addEventListener('load', rippleEffect)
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



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-d08cd85eed70/SKILL.md).
