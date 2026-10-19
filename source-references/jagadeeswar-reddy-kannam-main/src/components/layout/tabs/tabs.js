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
