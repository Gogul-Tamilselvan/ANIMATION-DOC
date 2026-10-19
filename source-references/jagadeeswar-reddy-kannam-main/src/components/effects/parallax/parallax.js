// Connecting  functionality
import {
	ANIM,
	slideUp,
	slideDown,
	slideToggle,
	dataMediaQueries,
} from '@js/common/functions.js'

import './parallax.scss'

class Parallax {
	constructor(elements) {
		if (elements.length) {
			this.elements = Array.from(elements).map(
				el => new Parallax.Each(el, this.options)
			)
		}
	}
	destroyEvents() {
		this.elements.forEach(el => {
			el.destroyEvents()
		})
	}
	setEvents() {
		this.elements.forEach(el => {
			el.setEvents()
		})
	}
}
Parallax.Each = class {
	constructor(parent) {
		this.parent = parent
		this.elements = this.parent.querySelectorAll('[data-anim-parallax]')
		this.animation = this.animationFrame.bind(this)
		this.offset = 0
		this.value = 0
		this.smooth = parent.dataset.animParallaxSmooth
			? Number(parent.dataset.animParallaxSmooth)
			: 15
		this.setEvents()
	}
	setEvents() {
		this.animationID = window.requestAnimationFrame(this.animation)
	}
	destroyEvents() {
		window.cancelAnimationFrame(this.animationID)
	}
	animationFrame() {
		const topToWindow = this.parent.getBoundingClientRect().top
		const heightParent = this.parent.offsetHeight
		const heightWindow = window.innerHeight
		const positionParent = {
			top: topToWindow - heightWindow,
			bottom: topToWindow + heightParent,
		}
		const centerPoint = this.parent.dataset.animParallaxCenter
			? this.parent.dataset.animParallaxCenter
			: 'center'

		if (positionParent.top < 30 && positionParent.bottom > -30) {
			// The element is in the initial position (0,0) when the parent is positioned relative to the screen:
			switch (centerPoint) {
				// Top point (the start of the parent touches the top edge of the screen)
				case 'top':
					this.offset = -1 * topToWindow
					break
				// Center of the screen (the middle of the parent is in the center of the screen)
				case 'center':
					this.offset = heightWindow / 2 - (topToWindow + heightParent / 2)
					break
				// Start: bottom of the screen = top of the parent
				case 'bottom':
					this.offset = heightWindow - (topToWindow + heightParent)
					break
			}
		}
		this.value += (this.offset - this.value) / this.smooth
		this.animationID = window.requestAnimationFrame(this.animation)

		this.elements.forEach(el => {
			const parameters = {
				axis: el.dataset.axis ? el.dataset.axis : 'v',
				direction: el.dataset.animParallaxDirection
					? el.dataset.animParallaxDirection + '1'
					: '-1',
				coefficient: el.dataset.animParallaxCoefficient
					? Number(el.dataset.animParallaxCoefficient)
					: 5,
				additionalProperties: el.dataset.animParallaxProperties
					? el.dataset.animParallaxProperties
					: '',
			}
			this.parameters(el, parameters)
		})
	}
	parameters(el, parameters) {
		if (parameters.axis == 'v') {
			el.style.transform = `translate3D(0, ${(
				parameters.direction *
				(this.value / parameters.coefficient)
			).toFixed(2)}px,0) ${parameters.additionalProperties}`
		} else if (parameters.axis == 'h') {
			el.style.transform = `translate3D(${(
				parameters.direction *
				(this.value / parameters.coefficient)
			).toFixed(2)}px,0,0) ${parameters.additionalProperties}`
		}
	}
}
if (document.querySelector('[data-anim-parallax-parent]')) {
	new Parallax(document.querySelectorAll('[data-anim-parallax-parent]'))
}
