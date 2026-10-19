// Connecting  functionality
import {
	isMobile,
	gotoBlock,
	getHash,
	ANIM,
	bodyUnlock,
} from '@js/common/functions.js'

// Smooth page navigation
export function pageNavigation() {
	// Handle click on navigation item
	document.addEventListener('click', pageNavigationAction)
	// If scrollWatcher is enabled, highlight the current menu item
	document.addEventListener('watcherCallback', pageNavigationAction)
	// Main function
	function pageNavigationAction(e) {
		if (e.type === 'click') {
			const targetElement = e.target
			if (targetElement.closest('[data-anim-scrollto]')) {
				const gotoLink = targetElement.closest('[data-anim-scrollto]')
				const gotoLinkSelector = gotoLink.dataset.animScrollto
					? gotoLink.dataset.animScrollto
					: ''
				const noHeader = gotoLink.hasAttribute('data-anim-scrollto-header')
					? true
					: false
				const gotoSpeed = gotoLink.dataset.animScrolltoSpeed
					? gotoLink.dataset.animScrolltoSpeed
					: 500
				const offsetTop = gotoLink.dataset.animScrolltoTop
					? parseInt(gotoLink.dataset.animScrolltoTop)
					: 0
				if (window.fullpage) {
					const fullpageSection = document
						.querySelector(`${gotoLinkSelector}`)
						.closest('[data-anim-fullpage-section]')
					const fullpageSectionId = fullpageSection
						? +fullpageSection.dataset.animFullpageId
						: null
					if (fullpageSectionId !== null) {
						window.fullpage.switchingSection(fullpageSectionId)
						// Close the menu if it is open
						if (document.documentElement.hasAttribute('data-anim-menu-open')) {
							bodyUnlock()
							document.documentElement.removeAttribute('data-anim-menu-open')
						}
					}
				} else {
					gotoBlock(gotoLinkSelector, noHeader, gotoSpeed, offsetTop)
				}
				e.preventDefault()
			}
		} else if (e.type === 'watcherCallback' && e.detail) {
			const entry = e.detail.entry
			const targetElement = entry.target
			// Process navigation items: if navigator value is specified, highlight the current menu item
			if (targetElement.dataset.animWatcher === 'navigator') {
				const navigatorActiveItem = document.querySelector(
					`[data-anim-scrollto].--navigator-active`
				)
				let navigatorCurrentItem
				if (
					targetElement.id &&
					document.querySelector(`[data-anim-scrollto="#${targetElement.id}"]`)
				) {
					navigatorCurrentItem = document.querySelector(
						`[data-anim-scrollto="#${targetElement.id}"]`
					)
				} else if (targetElement.classList.length) {
					for (let index = 0; index < targetElement.classList.length; index++) {
						const element = targetElement.classList[index]
						if (document.querySelector(`[data-anim-scrollto=".${element}"]`)) {
							navigatorCurrentItem = document.querySelector(
								`[data-anim-scrollto=".${element}"]`
							)
							break
						}
					}
				}
				if (entry.isIntersecting) {
					// The object is visible
					// navigatorActiveItem ? navigatorActiveItem.classList.remove('--navigator-active') : null;
					navigatorCurrentItem
						? navigatorCurrentItem.classList.add('--navigator-active')
						: null
					//const activeItems = document.querySelectorAll('.--navigator-active');
					//activeItems.length > 1 ? chooseOne(activeItems) : null
				} else {
					// The object is not visible
					navigatorCurrentItem
						? navigatorCurrentItem.classList.remove('--navigator-active')
						: null
				}
			}
		}
	}
	function chooseOne(activeItems) {}
	// Scroll by hash
	if (getHash()) {
		let goToHash
		if (document.querySelector(`#${getHash()}`)) {
			goToHash = `#${getHash()}`
		} else if (document.querySelector(`.${getHash()}`)) {
			goToHash = `.${getHash()}`
		}
		goToHash ? gotoBlock(goToHash) : null
	}
}

document.querySelector('[data-anim-scrollto]')
	? window.addEventListener('load', pageNavigation)
	: null
