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
