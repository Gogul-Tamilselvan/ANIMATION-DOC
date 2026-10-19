# Breakpoint-aware details accordion

ID: fx-e47ddafa4b88

## Visual preview
[Open the original live scene](/p/Minimalistic-main/component-spollers.html). Trigger: Summary click / media breakpoint. Target: [data-anim-spollers]. Status: component interaction observed · variant unverified.

## Description
Delegates summary clicks, controls details open and hidden states, and slides bodies with shared helpers. Configured media breakpoints change between accordion and expanded layout.

Record type: interaction state. Category: Layouts & cards / Cards, grids, and layout transitions.

## Original source and attribution
[Minimalistic-main/src/components/layout/spollers/spollers.js:1](../source-references/Minimalistic-main/src/components/layout/spollers/spollers.js) (through line 191). Original project metadata and licensing files are retained in source-references/Minimalistic-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Minimalistic-main/component-spollers.html on the library server. To reuse the exact scene in another site, copy public/projects/Minimalistic-main, source-references/Minimalistic-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. slideUp,
2. slideDown,
3. slideToggle,
4. spollersBlock.classList.add('--spoller-init')
5. spollersBlock.classList.remove('--spoller-init')
6. spollerTitle.classList.add('--spoller-active')
7. spollerTitle.setAttribute('tabindex', '-1')
8. spollerTitle.classList.remove('--spoller-active')
9. el.closest('[data-anim-spollers]').classList.contains('--spoller-init')
10. : setTimeout(() => {
11. spollerTitle.classList.toggle('--spoller-active')
12. slideToggle(spollerTitle.nextElementSibling, spollerSpeed)
13. spollerTitle.classList.contains('--spoller-active')
14. //setTimeout(() => {
15. if (spollersBlock.classList.contains('--spoller-init')) {
16. spollerClose.classList.remove('--spoller-active')
17. slideUp(spollerClose.nextElementSibling, spollerSpeed)
18. setTimeout(() => {
19. spollerActiveTitle.classList.remove('--spoller-active')
20. slideUp(spollerActiveTitle.nextElementSibling, spollerSpeed)
21. setTimeout(() => {

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/layouts-cards/fx-e47ddafa4b88/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/layouts-cards/fx-e47ddafa4b88/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
// Import functionality
import {
	ANIM,
	slideUp,
	slideDown,
	slideToggle,
	dataMediaQueries,
} from '@js/common/functions.js'

// Import base styles
import './spollers.scss'

export function spollers() {
	const spollersArray = document.querySelectorAll('[data-anim-spollers]')
	if (spollersArray.length > 0) {
		ANIM(`_ANIM_SPOLLERS_START`, spollersArray.length)

		// Click event
		document.addEventListener('click', setSpollerAction)

		// Get regular spollers
		const spollersRegular = Array.from(spollersArray).filter(function (
			item,
			index,
			self
		) {
			return !item.dataset.animSpollers.split(',')[0]
		})

		// Initialize regular spollers
		if (spollersRegular.length) {
			initSpollers(spollersRegular)
		}

		// Get spollers with media queries
		let mdQueriesArray = dataMediaQueries(spollersArray, 'animSpollers')
		if (mdQueriesArray && mdQueriesArray.length) {
			mdQueriesArray.forEach(mdQueriesItem => {
				// Event
				mdQueriesItem.matchMedia.addEventListener('change', function () {
					initSpollers(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia)
				})
				initSpollers(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia)
			})
		}

		// Initialization
		function initSpollers(spollersArray, matchMedia = false) {
			spollersArray.forEach(spollersBlock => {
				spollersBlock = matchMedia ? spollersBlock.item : spollersBlock
				if (matchMedia.matches || !matchMedia) {
					spollersBlock.classList.add('--spoller-init')
					initSpollerBody(spollersBlock)
				} else {
					spollersBlock.classList.remove('--spoller-init')
					initSpollerBody(spollersBlock, false)
				}
			})
		}

		// Content handling
		function initSpollerBody(spollersBlock, hideSpollerBody = true) {
			let spollerItems = spollersBlock.querySelectorAll('details')
			if (spollerItems.length) {
				//spollerItems = Array.from(spollerItems).filter(item => item.closest('[data-spollers]') === spollersBlock);
				spollerItems.forEach(spollerItem => {
					let spollerTitle = spollerItem.querySelector('summary')
					if (hideSpollerBody) {
						spollerTitle.removeAttribute('tabindex')
						if (!spollerItem.hasAttribute('data-anim-spollers-open')) {
							spollerItem.open = false
							spollerTitle.nextElementSibling.hidden = true
						} else {
							spollerTitle.classList.add('--spoller-active')
							spollerItem.open = true
						}
					} else {
						spollerTitle.setAttribute('tabindex', '-1')
						spollerTitle.classList.remove('--spoller-active')
						spollerItem.open = true
						spollerTitle.nextElementSibling.hidden = false
					}
				})
			}
		}

		function setSpollerAction(e) {
			const el = e.target
			if (el.closest('summary') && el.closest('[data-anim-spollers]')) {
				e.preventDefault()
				if (
					el.closest('[data-anim-spollers]').classList.contains('--spoller-init')
				) {
					const spollerTitle = el.closest('summary')
					const spollerBlock = spollerTitle.closest('details')
					const spollersBlock = spollerTitle.closest('[data-anim-spollers]')
					const oneSpoller = spollersBlock.hasAttribute('data-anim-spollers-one')
					const scrollSpoller = spollerBlock.hasAttribute(
						'data-anim-spollers-scroll'
					)
					const spollerSpeed = spollersBlock.dataset.animSpollersSpeed
						? parseInt(spollersBlock.dataset.animSpollersSpeed)
						: 500

					if (!spollersBlock.querySelectorAll('.--slide').length) {
						if (oneSpoller && !spollerBlock.open) {
							hideSpollersBody(spollersBlock)
						}

						!spollerBlock.open
							? (spollerBlock.open = true)
							: setTimeout(() => {
									spollerBlock.open = false
							  }, spollerSpeed)

						spollerTitle.classList.toggle('--spoller-active')
						slideToggle(spollerTitle.nextElementSibling, spollerSpeed)

						if (
							scrollSpoller &&
							spollerTitle.classList.contains('--spoller-active')
						) {
							const scrollSpollerValue = spollerBlock.dataset.animSpollersScroll
							const scrollSpollerOffset = +scrollSpollerValue
								? +scrollSpollerValue
								: 0
							const scrollSpollerNoHeader = spollerBlock.hasAttribute(
								'data-anim-spollers-scroll-noheader'
							)
								? document.querySelector('.header').offsetHeight
								: 0

							//setTimeout(() => {
							window.scrollTo({
								top:
									spollerBlock.offsetTop -
									(scrollSpollerOffset + scrollSpollerNoHeader),
								behavior: 'smooth',
							})
							//}, spollerSpeed);
						}
					}
				}
			}

			// Close on click outside the spoller
			if (!el.closest('[data-anim-spollers]')) {
				const spollersClose = document.querySelectorAll(
					'[data-anim-spollers-close]'
				)
				if (spollersClose.length) {
					spollersClose.forEach(spollerClose => {
						const spollersBlock = spollerClose.closest('[data-anim-spollers]')
						const spollerCloseBlock = spollerClose.parentNode
						if (spollersBlock.classList.contains('--spoller-init')) {
							const spollerSpeed = spollersBlock.dataset.animSpollersSpeed
								? parseInt(spollersBlock.dataset.animSpollersSpeed)
								: 500
							spollerClose.classList.remove('--spoller-active')
							slideUp(spollerClose.nextElementSibling, spollerSpeed)
							setTimeout(() => {
								spollerCloseBlock.open = false
							}, spollerSpeed)
						}
					})
				}
			}
		}

		function hideSpollersBody(spollersBlock) {
			const spollerActiveBlock = spollersBlock.querySelector('details[open]')
			if (
				spollerActiveBlock &&
				!spollersBlock.querySelectorAll('.--slide').length
			) {
				const spollerActiveTitle = spollerActiveBlock.querySelector('summary')
				const spollerSpeed = spollersBlock.dataset.animSpollersSpeed
					? parseInt(spollersBlock.dataset.animSpollersSpeed)
					: 500
				spollerActiveTitle.classList.remove('--spoller-active')
				slideUp(spollerActiveTitle.nextElementSibling, spollerSpeed)
				setTimeout(() => {
					spollerActiveBlock.open = false
				}, spollerSpeed)
			}
		}
	}
}

window.addEventListener('load', spollers)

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
[Use the reproduction skill](../skills/fx-e47ddafa4b88/SKILL.md).
