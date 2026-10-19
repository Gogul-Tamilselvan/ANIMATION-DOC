# Selectable fractional star rating

ID: fx-0c664cd6fbaa

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/component-rating.html). Trigger: Rating radio click. Target: [data-anim-rating]. Status: component interaction observed · variant unverified.

## Description
Builds a configurable star count, updates selected star states, and represents fractional ratings with a percentage-width fill span.

Record type: interaction state. Category: Visual treatments / Other visual effects.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/components/forms/rating/rating.js:1](../source-references/jagadeeswar-reddy-kannam-main/src/components/forms/rating/rating.js) (through line 84). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/jagadeeswar-reddy-kannam-main/component-rating.html on the library server. To reuse the exact scene in another site, copy public/projects/jagadeeswar-reddy-kannam-main, source-references/jagadeeswar-reddy-kannam-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. ratingItem.classList.remove('rating__item--active')
2. ratingItem.classList.add('rating__item--active')
3. `<span style="width:${resultPartItem * 100}%"></span>`

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/visual-treatments/fx-0c664cd6fbaa/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/visual-treatments/fx-0c664cd6fbaa/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
// Connecting  functionality
import { ANIM } from '@js/common/functions.js'

import './rating.scss'

export function formRating() {
	// Rating
	const ratings = document.querySelectorAll('[data-anim-rating]')
	if (ratings) {
		ratings.forEach(rating => {
			const ratingValue = +rating.dataset.animRatingValue
			const ratingSize = +rating.dataset.animRatingSize
				? +rating.dataset.animRatingSize
				: 5
			formRatingInit(rating, ratingSize)
			ratingValue ? formRatingSet(rating, ratingValue) : null
			document.addEventListener('click', formRatingAction)
		})
	}

	function formRatingAction(e) {
		const targetElement = e.target
		if (targetElement.closest('.rating__input')) {
			const currentElement = targetElement.closest('.rating__input')
			const ratingValue = +currentElement.value
			const rating = currentElement.closest('.rating')
			const ratingSet = rating.dataset.animRating === 'set'
			ratingSet ? formRatingGet(rating, ratingValue) : null
		}
	}

	function formRatingInit(rating, ratingSize) {
		let ratingItems = ``
		for (let index = 0; index < ratingSize; index++) {
			index === 0 ? (ratingItems += `<div class="rating__items">`) : null
			ratingItems += `
				<label class="rating__item">
					<input class="rating__input" type="radio" name="rating" value="${index + 1}">
				</label>`
			index === ratingSize ? (ratingItems += `</div">`) : null
		}
		rating.insertAdjacentHTML('beforeend', ratingItems)
	}

	function formRatingGet(rating, ratingValue) {
		// Here you would send the rating (ratingValue) to the backend...
		// Get a new average rating via formRatingSend()
		// Or display the value selected by the user
		const resultRating = ratingValue
		formRatingSet(rating, resultRating)
	}

	function formRatingSet(rating, value) {
		const ratingItems = rating.querySelectorAll('.rating__item')
		const resultFullItems = parseInt(value)
		const resultPartItem = value - resultFullItems

		rating.hasAttribute('data-rating-title') ? (rating.title = value) : null

		ratingItems.forEach((ratingItem, index) => {
			ratingItem.classList.remove('rating__item--active')
			ratingItem.querySelector('span')
				? ratingItems[index].querySelector('span').remove()
				: null

			if (index <= resultFullItems - 1) {
				ratingItem.classList.add('rating__item--active')
			}
			if (index === resultFullItems && resultPartItem) {
				ratingItem.insertAdjacentHTML(
					'beforeend',
					`<span style="width:${resultPartItem * 100}%"></span>`
				)
			}
		})
	}

	function formRatingSend() {}
}

document.querySelector('[data-anim-rating]')
	? window.addEventListener('load', formRating)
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
[Use the reproduction skill](../skills/fx-0c664cd6fbaa/SKILL.md).
