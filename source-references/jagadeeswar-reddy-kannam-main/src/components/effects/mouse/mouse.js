// Connecting the "Freelancer's Chambers" functionality
import { isMobile, ANIM } from '@js/common/functions.js'

// Mouse parallax module


/*
For the element that should move with the mouse, specify the data-anim-mouse attribute

// =========
If additional settings are needed – specify

Attribute											Default value
-------------------------------------------------------------------------------------------------------------------
data-anim-mouse-cx="x_coefficient"					100							higher value – smaller offset percentage
data-anim-mouse-cy="y_coefficient"					100							higher value – smaller offset percentage
data-anim-mouse-dxr																		opposite X axis
data-anim-mouse-dyr																		opposite Y axis
data-anim-mouse-a="animation_speed"					50								higher value – higher speed

// =========
If you need to track mouse movement inside a parent block – set the data-anim-mouse-mouse-wrapper attribute on that parent

If the parallax is an image – stretch it to >100%.
For example:
	width: 130%;
	height: 130%;
	top: -15%;
	left: -15%;
*/
class MousePRLX {
	constructor(props, data = null) {
		let defaultConfig = {
			init: true,
		}
		this.config = Object.assign(defaultConfig, props)
		if (this.config.init) {
			const paralaxMouse = document.querySelectorAll('[data-anim-mouse]')
			if (paralaxMouse.length) {
				this.paralaxMouseInit(paralaxMouse)
				ANIM(`_ANIM_MOUSE_START`, paralaxMouse.length)
			} else {
				ANIM(`_ANIM_MOUSE_SLEEP`)
			}
		}
	}
	paralaxMouseInit(paralaxMouse) {
		paralaxMouse.forEach(el => {
			const paralaxMouseWrapper = el.closest('[data-anim-mouse-wrapper]')

			// X coefficient
			const paramСoefficientX = +el.dataset.animMouseCx || 100
			// Y coefficient
			const paramСoefficientY = +el.dataset.animMouseCy || 100
			// X direction
			const directionX = el.hasAttribute('data-anim-mouse-dxr') ? -1 : 1
			// Y direction
			const directionY = el.hasAttribute('data-anim-mouse-dyr') ? -1 : 1
			// Animation speed
			const paramAnimation = el.dataset.prlxA ? +el.dataset.prlxA : 50

			// Variable declaration
			let positionX = 0,
				positionY = 0
			let coordXprocent = 0,
				coordYprocent = 0

			setMouseParallaxStyle()

			// Check for a parent where mouse position will be tracked
			if (paralaxMouseWrapper) {
				mouseMoveParalax(paralaxMouseWrapper)
			} else {
				mouseMoveParalax()
			}

			function setMouseParallaxStyle() {
				const distX = coordXprocent - positionX
				const distY = coordYprocent - positionY
				positionX = positionX + (distX * paramAnimation) / 1000
				positionY = positionY + (distY * paramAnimation) / 1000
				el.style.cssText = `transform: translate3D(${
					(directionX * positionX) / (paramСoefficientX / 10)
				}%,${
					(directionY * positionY) / (paramСoefficientY / 10)
				}%,0) rotate(0.02deg);`
				requestAnimationFrame(setMouseParallaxStyle)
			}
			function mouseMoveParalax(wrapper = window) {
				wrapper.addEventListener('mousemove', function (e) {
					const offsetTop = el.getBoundingClientRect().top + window.scrollY
					if (
						offsetTop >= window.scrollY ||
						offsetTop + el.offsetHeight >= window.scrollY
					) {
						// Get block width and height
						const parallaxWidth = window.innerWidth
						const parallaxHeight = window.innerHeight
						// Zero in the center
						const coordX = e.clientX - parallaxWidth / 2
						const coordY = e.clientY - parallaxHeight / 2
						// Get percentages
						coordXprocent = (coordX / parallaxWidth) * 100
						coordYprocent = (coordY / parallaxHeight) * 100
					}
				})
			}
		})
	}
}
// Initialize
document.querySelector('[data-anim-mouse]')
	? window.addEventListener('load', new MousePRLX({}))
	: null
