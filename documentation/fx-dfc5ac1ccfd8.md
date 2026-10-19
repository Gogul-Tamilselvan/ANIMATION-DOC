# marquee · marquee

ID: fx-dfc5ac1ccfd8

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/component-marquee.html). Trigger: Continuous / element mounted. Target: [data-anim-marquee]. Status: component motion observed · variant unverified.

## Description
Visual treatment for [data-anim-marquee]. ANIM } from '@js/common/functions.js' import './marquee.scss' const marquee = () => { const $marqueeArray = document.querySelectorAll('[data-anim-marquee]') const ATTR_NAMES = { wrapper: 'data-anim-marquee-wrapper', inner: 'data-anim-marquee-inner', item: 'data-anim-marquee-item', } if (!$marqueeArray.length) return const { head } = document const debounce = (delay, fn) => { let timerId return (...args) => { if (timerId) { clearTimeout(timerId) }

Record type: motion or transition. Category: Typography / Text and typography animations.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/components/effects/marquee/marquee.js:1](../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/marquee/marquee.js) (through line 304). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/jagadeeswar-reddy-kannam-main/component-marquee.html on the library server. To reuse the exact scene in another site, copy public/projects/jagadeeswar-reddy-kannam-main, source-references/jagadeeswar-reddy-kannam-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. const debounce = (delay, fn) => {
2. }, delay)
3. Array.from($childElements).forEach($childItem =>
4. 'animationiteration',
5. 'animationiteration',
6. will-change: transform;`
7. will-change: transform;`
8. baseStyle += `inset-inline-start: -${firstScreenVisibleSize}px;;`
9. const animation = () => {
10. transform: translate${isVertical ? 'Y' : 'X'}(${
11. transform: translate${isVertical ? 'Y' : 'X'}(${setdirectionAnim(
12. $marqueeInner.style.animation = `${animName} ${
13. let $childrenEl = Array.from($marqueeInner.children)
14. animation()
15. target.style.animationPlayState =

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/typography/fx-dfc5ac1ccfd8/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/typography/fx-dfc5ac1ccfd8/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
// Connecting  functionality
import { ANIM } from '@js/common/functions.js'

import './marquee.scss'

const marquee = () => {
	const $marqueeArray = document.querySelectorAll('[data-anim-marquee]')
	const ATTR_NAMES = {
		wrapper: 'data-anim-marquee-wrapper',
		inner: 'data-anim-marquee-inner',
		item: 'data-anim-marquee-item',
	}

	if (!$marqueeArray.length) return

	const { head } = document

	const debounce = (delay, fn) => {
		let timerId
		return (...args) => {
			if (timerId) {
				clearTimeout(timerId)
			}
			timerId = setTimeout(() => {
				fn(...args)
				timerId = null
			}, delay)
		}
	}

	const onWindowWidthResize = cb => {
		if (!cb && !isFunction(cb)) return

		let prevWidth = 0

		const handleResize = () => {
			const currentWidth = window.innerWidth

			if (prevWidth !== currentWidth) {
				prevWidth = currentWidth
				cb()
			}
		}

		window.addEventListener('resize', debounce(50, handleResize))

		handleResize()
	}

	const buildMarquee = marqueeNode => {
		if (!marqueeNode) return

		const $marquee = marqueeNode
		const $childElements = $marquee.children

		if (!$childElements.length) return
		//$marquee.setAttribute(ATTR_NAMES.wrapper, '');
		Array.from($childElements).forEach($childItem =>
			$childItem.setAttribute(ATTR_NAMES.item, '')
		)

		const htmlStructure = `<div ${ATTR_NAMES.inner}>${$marquee.innerHTML}</div>`
		$marquee.innerHTML = htmlStructure
	}

	const getElSize = ($el, isVertical) => {
		if (isVertical) return $el.offsetHeight
		return $el.offsetWidth
	}

	$marqueeArray.forEach($wrapper => {
		if (!$wrapper) return

		buildMarquee($wrapper)

		const $marqueeInner = $wrapper.firstElementChild
		let cacheArray = []

		if (!$marqueeInner) return

		const dataMarqueeSpace = parseFloat(
			$wrapper.getAttribute('data-anim-marquee-space')
		)
		const $items = $wrapper.querySelectorAll(`[${ATTR_NAMES.item}]`)
		const speed =
			parseFloat($wrapper.getAttribute('data-anim-marquee-speed')) / 10 || 100
		const isMousePaused = $wrapper.hasAttribute('data-anim-marquee-pause')
		const direction = $wrapper.getAttribute('data-anim-marquee-direction')
		const isVertical = direction === 'bottom' || direction === 'top'
		const animName = `marqueeAnimation-${Math.floor(Math.random() * 10000000)}`
		let spaceBetweenItem = parseFloat(
			window.getComputedStyle($items[0])?.getPropertyValue('margin-right')
		)
		let spaceBetween = spaceBetweenItem
			? spaceBetweenItem
			: !isNaN(dataMarqueeSpace)
			? dataMarqueeSpace
			: 30
		let startPosition =
			parseFloat($wrapper.getAttribute('data-anim-marquee-start')) || 0

		let sumSize = 0
		let firstScreenVisibleSize = 0
		let initialSizeElements = 0
		let initialElementsLength = $marqueeInner.children.length
		let index = 0
		let counterDuplicateElements = 0

		const initEvents = () => {
			if (startPosition)
				$marqueeInner.addEventListener(
					'animationiteration',
					onChangeStartPosition
				)

			if (!isMousePaused) return
			$marqueeInner.removeEventListener('mouseenter', onChangePaused)
			$marqueeInner.removeEventListener('mouseleave', onChangePaused)
			$marqueeInner.addEventListener('mouseenter', onChangePaused)
			$marqueeInner.addEventListener('mouseleave', onChangePaused)
		}

		const onChangeStartPosition = () => {
			startPosition = 0
			$marqueeInner.removeEventListener(
				'animationiteration',
				onChangeStartPosition
			)
			onResize()
		}

		const setBaseStyles = firstScreenVisibleSize => {
			let baseStyle = 'display: flex; flex-wrap: nowrap;'

			if (isVertical) {
				baseStyle += `
				flex-direction: column;
				position: relative;
				will-change: transform;`

				if (direction === 'bottom') {
					baseStyle += `top: -${firstScreenVisibleSize}px;`
				}
			} else {
				baseStyle += `
				position: relative;
				will-change: transform;`

				if (direction === 'right') {
					baseStyle += `inset-inline-start: -${firstScreenVisibleSize}px;;`
				}
			}

			$marqueeInner.style.cssText = baseStyle
		}

		const setdirectionAnim = totalWidth => {
			switch (direction) {
				case 'right':
				case 'bottom':
					return totalWidth
				default:
					return -totalWidth
			}
		}

		const animation = () => {
			const keyFrameCss = `@keyframes ${animName} {
					 0% {
						 transform: translate${isVertical ? 'Y' : 'X'}(${
				!isVertical && window.stateRtl ? -startPosition : startPosition
			}%);
					 }
					 100% {
						 transform: translate${isVertical ? 'Y' : 'X'}(${setdirectionAnim(
				!isVertical && window.stateRtl
					? -firstScreenVisibleSize
					: firstScreenVisibleSize
			)}px);
					 }
				 }`
			const $style = document.createElement('style')

			$style.classList.add(animName)
			$style.innerHTML = keyFrameCss
			head.append($style)

			$marqueeInner.style.animation = `${animName} ${
				(firstScreenVisibleSize +
					(startPosition * firstScreenVisibleSize) / 100) /
				speed
			}s infinite linear`
		}

		const addDublicateElements = () => {
			sumSize =
				firstScreenVisibleSize =
				initialSizeElements =
				counterDuplicateElements =
				index =
					0

			const $parentNodeWidth = getElSize($wrapper, isVertical)

			let $childrenEl = Array.from($marqueeInner.children)

			if (!$childrenEl.length) return

			if (!cacheArray.length) {
				cacheArray = $childrenEl.map($item => $item)
			} else {
				$childrenEl = [...cacheArray]
			}

			$marqueeInner.style.display = 'flex'
			if (isVertical) $marqueeInner.style.flexDirection = 'column'
			$marqueeInner.innerHTML = ''
			$childrenEl.forEach($item => {
				$marqueeInner.append($item)
			})

			$childrenEl.forEach($item => {
				if (isVertical) {
					$item.style.marginBottom = `${spaceBetween}px`
				} else {
					$item.style.marginRight = `${spaceBetween}px`
					$item.style.flexShrink = 0
				}

				const sizeEl = getElSize($item, isVertical)

				sumSize += sizeEl + spaceBetween
				firstScreenVisibleSize += sizeEl + spaceBetween
				initialSizeElements += sizeEl + spaceBetween
				counterDuplicateElements += 1

				return sizeEl
			})

			const $multiplyWidth = $parentNodeWidth * 2 + initialSizeElements

			for (; sumSize < $multiplyWidth; index += 1) {
				if (!$childrenEl[index]) index = 0

				const $cloneNone = $childrenEl[index].cloneNode(true)
				const $lastElement = $marqueeInner.children[index]

				$marqueeInner.append($cloneNone)

				sumSize += getElSize($lastElement, isVertical) + spaceBetween

				if (
					firstScreenVisibleSize < $parentNodeWidth ||
					counterDuplicateElements % initialElementsLength !== 0
				) {
					counterDuplicateElements += 1
					firstScreenVisibleSize +=
						getElSize($lastElement, isVertical) + spaceBetween
				}
			}

			setBaseStyles(firstScreenVisibleSize)
		}

		const correctSpaceBetween = () => {
			if (spaceBetweenItem) {
				$items.forEach($item => $item.style.removeProperty('margin-right'))

				spaceBetweenItem = parseFloat(
					window.getComputedStyle($items[0]).getPropertyValue('margin-right')
				)
				spaceBetween = spaceBetweenItem
					? spaceBetweenItem
					: !isNaN(dataMarqueeSpace)
					? dataMarqueeSpace
					: 30
			}
		}

		const init = () => {
			correctSpaceBetween()
			addDublicateElements()
			animation()
			initEvents()
		}

		const onResize = () => {
			head.querySelector(`.${animName}`)?.remove()
			init()
		}

		const onChangePaused = e => {
			const { type, target } = e

			target.style.animationPlayState =
				type === 'mouseenter' ? 'paused' : 'running'
		}

		onWindowWidthResize(onResize)
	})
}

marquee()

```

## Customization
- `speed =
			parseFloat($wrapper.getAttribute('data-anim-marquee-speed')) / 10 || 100`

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
[Use the reproduction skill](../skills/fx-dfc5ac1ccfd8/SKILL.md).
