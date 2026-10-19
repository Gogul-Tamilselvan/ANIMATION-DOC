# Touch/mouse before-after image divider

ID: fx-8eebdb7da9e4

## Visual preview
[Open the original live scene](/p/Minimalistic-main/). Trigger: Pointer hover and touch/mouse drag. Target: [data-anim-beforeafter]. Status: blocked.

## Description
Dragging a comparison handle updates the after-image clip boundary. Hover side classes indicate which half is under the pointer, and document-level move/release listeners support continued dragging.

Record type: motion or transition. Category: Images & media / Image and video effects.

## Original source and attribution
[Minimalistic-main/src/components/layout/beforeafter/beforeafter.js:1](../source-references/Minimalistic-main/src/components/layout/beforeafter/beforeafter.js) (through line 143). Original project metadata and licensing files are retained in source-references/Minimalistic-main. No new license is granted for source, brands, fonts or media.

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
1. beforeAfter.classList.remove('-right')
2. beforeAfter.classList.add('-left')
3. beforeAfter.classList.add('-right')
4. beforeAfter.classList.remove('-left')
5. beforeAfter.classList.remove('-left')
6. beforeAfter.classList.remove('-right')
7. window.getComputedStyle(beforeAfterArrow).getPropertyValue('width')
8. width: beforeAfter.offsetWidth,
9. if (posLeft <= beforeAfterSizes.width && posLeft > 0) {
10. const way = (posLeft / beforeAfterSizes.width) * 100
11. afterItem.style.cssText = `width: ${100 - way}%`
12. } else if (posLeft >= beforeAfterSizes.width) {
13. afterItem.style.cssText = `width: 0%`
14. afterItem.style.cssText = `width: 100%`

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/images-media/fx-8eebdb7da9e4/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/images-media/fx-8eebdb7da9e4/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
// Import  functionality
import { isMobile, ANIM } from '@js/common/functions.js'

// Import base styles
import './beforeafter.scss'

class BeforeAfter {
	constructor(props) {
		const defaultConfig = {
			init: true,
			logging: true,
		}

		this.config = Object.assign(defaultConfig, props)

		if (this.config.init) {
			const beforeAfterItems = document.querySelectorAll(
				'[data-anim-beforeafter]'
			)

			if (beforeAfterItems.length > 0) {
				this.setLogging(`Woke up, I see elements: ${beforeAfterItems.length}`)
				this.beforeAfterInit(beforeAfterItems)
			} else {
				this.setLogging(`Woke up, I don’t see any elements`)
			}
		}
	}

	beforeAfterInit(beforeAfterItems) {
		beforeAfterItems.forEach(beforeAfter => {
			if (beforeAfter) {
				this.beforeAfterClasses(beforeAfter)
				this.beforeAfterItemInit(beforeAfter)
			}
		})
	}

	beforeAfterClasses(beforeAfter) {
		// const beforeAfterArrow = beforeAfter.querySelector('[data-anim-beforeafter-arrow]');
		beforeAfter.addEventListener('mouseover', function (e) {
			const targetElement = e.target

			if (!targetElement.hasAttribute('data-anim-beforeafter-arrow')) {
				if (targetElement.closest('[data-anim-beforeafter-before]')) {
					beforeAfter.classList.remove('-right')
					beforeAfter.classList.add('-left')
				} else {
					beforeAfter.classList.add('-right')
					beforeAfter.classList.remove('-left')
				}
			}
		})

		beforeAfter.addEventListener('mouseleave', function () {
			beforeAfter.classList.remove('-left')
			beforeAfter.classList.remove('-right')
		})
	}

	beforeAfterItemInit(beforeAfter) {
		const beforeAfterArrow = beforeAfter.querySelector(
			'[data-anim-beforeafter-arrow]'
		)
		const afterItem = beforeAfter.querySelector('[data-anim-beforeafter-after]')
		const beforeAfterArrowWidth = parseFloat(
			window.getComputedStyle(beforeAfterArrow).getPropertyValue('width')
		)

		let beforeAfterSizes = {}

		if (beforeAfterArrow) {
			isMobile.any()
				? beforeAfterArrow.addEventListener('touchstart', beforeAfterDrag)
				: beforeAfterArrow.addEventListener('mousedown', beforeAfterDrag)
		}

		function beforeAfterDrag(e) {
			beforeAfterSizes = {
				width: beforeAfter.offsetWidth,
				left: beforeAfter.getBoundingClientRect().left - scrollX,
			}

			if (isMobile.any()) {
				document.addEventListener('touchmove', beforeAfterArrowMove)
				document.addEventListener(
					'touchend',
					function () {
						document.removeEventListener('touchmove', beforeAfterArrowMove)
					},
					{ once: true }
				)
			} else {
				document.addEventListener('mousemove', beforeAfterArrowMove)
				document.addEventListener(
					'mouseup',
					function () {
						document.removeEventListener('mousemove', beforeAfterArrowMove)
					},
					{ once: true }
				)
			}

			document.addEventListener(
				'dragstart',
				function (e) {
					e.preventDefault()
				},
				{ once: true }
			)
		}

		function beforeAfterArrowMove(e) {
			const posLeft =
				e.type === 'touchmove'
					? e.touches[0].clientX - beforeAfterSizes.left
					: e.clientX - beforeAfterSizes.left

			if (posLeft <= beforeAfterSizes.width && posLeft > 0) {
				const way = (posLeft / beforeAfterSizes.width) * 100
				beforeAfterArrow.style.cssText = `left:calc(${way}% - ${beforeAfterArrowWidth}px)`
				afterItem.style.cssText = `width: ${100 - way}%`
			} else if (posLeft >= beforeAfterSizes.width) {
				beforeAfterArrow.style.cssText = `left: calc(100% - ${beforeAfterArrowWidth}px)`
				afterItem.style.cssText = `width: 0%`
			} else if (posLeft <= 0) {
				beforeAfterArrow.style.cssText = `left: 0%`
				afterItem.style.cssText = `width: 100%`
			}
		}
	}

	// Console logging
	setLogging(message) {
		if (this.config.logging) {
			ANIM(`[BeforeAfter]: ${message}`)
		}
	}
}

// Run
new BeforeAfter({})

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



Blockers: Original before/after panels contain no images or dimensions, producing a zero-height drag handle.

## AI reproduction
[Use the reproduction skill](../skills/fx-8eebdb7da9e4/SKILL.md).
