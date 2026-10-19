# Hash-linked animated tabs-to-accordion layout

ID: fx-7fff5308a1dc

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/component-tabs.html). Trigger: Tab click / URL hash / media breakpoint. Target: [data-anim-tabs]. Status: component interaction observed · variant unverified.

## Description
Activates tab content with slide helpers, supports URL tab hashes, and moves titles into content bodies to form an accordion at media breakpoints.

Record type: interaction state. Category: Layouts & cards / Cards, grids, and layout transitions.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/components/layout/tabs/tabs.js:1](../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/tabs/tabs.js) (through line 188). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
JavaScript

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/jagadeeswar-reddy-kannam-main/component-tabs.html on the library server. To reuse the exact scene in another site, copy public/projects/jagadeeswar-reddy-kannam-main, source-references/jagadeeswar-reddy-kannam-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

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
4. tabsBlock.classList.add('--tab-init')
5. tabsBlock.setAttribute('data-anim-tabs-index', index)
6. tabsMediaItem.classList.add('--tab-spoller')
7. tabsMediaItem.classList.remove('--tab-spoller')
8. tabsActiveTitle ? tabsActiveTitle.classList.remove('--tab-active') : null
9. tabsTitles[index].setAttribute('data-anim-tabs-title', '')
10. tabsContentItem.setAttribute('data-anim-tabs-item', '')
11. tabsTitles[index].classList.add('--tab-active')
12. !tabsTitles[index].classList.contains('--tab-active')
13. if (tabsTitles[index].classList.contains('--tab-active')) {
14. slideDown(tabsContentItem, tabsBlockAnimate)
15. slideUp(tabsContentItem, tabsBlockAnimate)
16. !tabTitle.classList.contains('--tab-active') &&
17. ? tabActiveTitle[0].classList.remove('--tab-active')
18. tabTitle.classList.add('--tab-active')

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/layouts-cards/fx-7fff5308a1dc/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/layouts-cards/fx-7fff5308a1dc/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
import {
	ANIM,
	slideUp,
	slideDown,
	slideToggle,
	dataMediaQueries,
	getHash,
	setHash,
} from '@js/common/functions.js'

// Import base styles
import './tabs.scss'

export function tabs() {
	const tabs = document.querySelectorAll('[data-anim-tabs]')
	let tabsActiveHash = []

	if (tabs.length > 0) {
		const hash = getHash()

		ANIM(`_ANIM_TABS_START`, tabs.length)

		if (hash && hash.startsWith('tab-')) {
			tabsActiveHash = hash.replace('tab-', '').split('-')
		}

		tabs.forEach((tabsBlock, index) => {
			tabsBlock.classList.add('--tab-init')
			tabsBlock.setAttribute('data-anim-tabs-index', index)
			tabsBlock.addEventListener('click', setTabsAction)
			initTabs(tabsBlock)
		})

		// Get tabs with media queries
		let mdQueriesArray = dataMediaQueries(tabs, 'animTabs')
		if (mdQueriesArray && mdQueriesArray.length) {
			mdQueriesArray.forEach(mdQueriesItem => {
				// Event
				mdQueriesItem.matchMedia.addEventListener('change', function () {
					setTitlePosition(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia)
				})
				setTitlePosition(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia)
			})
		}
	}

	// Set title positions
	function setTitlePosition(tabsMediaArray, matchMedia) {
		tabsMediaArray.forEach(tabsMediaItem => {
			tabsMediaItem = tabsMediaItem.item
			let tabsTitles = tabsMediaItem.querySelector('[data-anim-tabs-titles]')
			let tabsTitleItems = tabsMediaItem.querySelectorAll(
				'[data-anim-tabs-title]'
			)
			let tabsContent = tabsMediaItem.querySelector('[data-anim-tabs-body]')
			let tabsContentItems = tabsMediaItem.querySelectorAll(
				'[data-anim-tabs-item]'
			)

			tabsTitleItems = Array.from(tabsTitleItems).filter(
				item => item.closest('[data-anim-tabs]') === tabsMediaItem
			)
			tabsContentItems = Array.from(tabsContentItems).filter(
				item => item.closest('[data-anim-tabs]') === tabsMediaItem
			)

			tabsContentItems.forEach((tabsContentItem, index) => {
				if (matchMedia.matches) {
					tabsContent.append(tabsTitleItems[index])
					tabsContent.append(tabsContentItem)
					tabsMediaItem.classList.add('--tab-spoller')
				} else {
					tabsTitles.append(tabsTitleItems[index])
					tabsMediaItem.classList.remove('--tab-spoller')
				}
			})
		})
	}

	// Content setup
	function initTabs(tabsBlock) {
		let tabsTitles = tabsBlock.querySelectorAll('[data-anim-tabs-titles]>*')
		let tabsContent = tabsBlock.querySelectorAll('[data-anim-tabs-body]>*')
		const tabsBlockIndex = tabsBlock.dataset.animTabsIndex
		const tabsActiveHashBlock = tabsActiveHash[0] == tabsBlockIndex

		if (tabsActiveHashBlock) {
			const tabsActiveTitle = tabsBlock.querySelector(
				'[data-anim-tabs-titles]>.--tab-active'
			)
			tabsActiveTitle ? tabsActiveTitle.classList.remove('--tab-active') : null
		}

		if (tabsContent.length) {
			tabsContent.forEach((tabsContentItem, index) => {
				tabsTitles[index].setAttribute('data-anim-tabs-title', '')
				tabsContentItem.setAttribute('data-anim-tabs-item', '')

				if (tabsActiveHashBlock && index == tabsActiveHash[1]) {
					tabsTitles[index].classList.add('--tab-active')
				}

				tabsContentItem.hidden =
					!tabsTitles[index].classList.contains('--tab-active')
			})
		}
	}

	function setTabsStatus(tabsBlock) {
		let tabsTitles = tabsBlock.querySelectorAll('[data-anim-tabs-title]')
		let tabsContent = tabsBlock.querySelectorAll('[data-anim-tabs-item]')
		const tabsBlockIndex = tabsBlock.dataset.animTabsIndex

		function isTabsAnimate(tabsBlock) {
			if (tabsBlock.hasAttribute('data-anim-tabs-animate')) {
				return tabsBlock.dataset.animTabsAnimate > 0
					? Number(tabsBlock.dataset.animTabsAnimate)
					: 500
			}
		}

		const tabsBlockAnimate = isTabsAnimate(tabsBlock)

		if (tabsContent.length > 0) {
			const isHash = tabsBlock.hasAttribute('data-anim-tabs-hash')

			tabsContent = Array.from(tabsContent).filter(
				item => item.closest('[data-anim-tabs]') === tabsBlock
			)
			tabsTitles = Array.from(tabsTitles).filter(
				item => item.closest('[data-anim-tabs]') === tabsBlock
			)

			tabsContent.forEach((tabsContentItem, index) => {
				if (tabsTitles[index].classList.contains('--tab-active')) {
					if (tabsBlockAnimate) {
						slideDown(tabsContentItem, tabsBlockAnimate)
					} else {
						tabsContentItem.hidden = false
					}

					if (isHash && !tabsContentItem.closest('.popup')) {
						setHash(`tab-${tabsBlockIndex}-${index}`)
					}
				} else {
					if (tabsBlockAnimate) {
						slideUp(tabsContentItem, tabsBlockAnimate)
					} else {
						tabsContentItem.hidden = true
					}
				}
			})
		}
	}

	function setTabsAction(e) {
		const el = e.target
		if (el.closest('[data-anim-tabs-title]')) {
			const tabTitle = el.closest('[data-anim-tabs-title]')
			const tabsBlock = tabTitle.closest('[data-anim-tabs]')

			if (
				!tabTitle.classList.contains('--tab-active') &&
				!tabsBlock.querySelector('.--slide')
			) {
				let tabActiveTitle = tabsBlock.querySelectorAll(
					'[data-anim-tabs-title].--tab-active'
				)
				tabActiveTitle.length
					? (tabActiveTitle = Array.from(tabActiveTitle).filter(
							item => item.closest('[data-anim-tabs]') === tabsBlock
					  ))
					: null
				tabActiveTitle.length
					? tabActiveTitle[0].classList.remove('--tab-active')
					: null

				tabTitle.classList.add('--tab-active')
				setTabsStatus(tabsBlock)
			}

			e.preventDefault()
		}
	}
}

window.addEventListener('load', tabs)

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
[Use the reproduction skill](../skills/fx-7fff5308a1dc/SKILL.md).
