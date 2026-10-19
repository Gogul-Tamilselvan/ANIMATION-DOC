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
