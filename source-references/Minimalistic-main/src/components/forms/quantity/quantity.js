// Import  functionality
import { ANIM } from '@js/common/functions.js'

import './quantity.scss'

export function formQuantity() {
	document.addEventListener('click', quantityActions)
	document.addEventListener('input', quantityActions)
	function quantityActions(e) {
		const type = e.type
		const targetElement = e.target
		if (type === 'click') {
			if (
				targetElement.closest('[data-anim-quantity-plus]') ||
				targetElement.closest('[data-anim-quantity-minus]')
			) {
				const valueElement = targetElement
					.closest('[data-anim-quantity]')
					.querySelector('[data-anim-quantity-value]')
				let value = parseInt(valueElement.value)
				if (targetElement.hasAttribute('data-anim-quantity-plus')) {
					value++
					if (
						+valueElement.dataset.animQuantityMax &&
						+valueElement.dataset.animQuantityMax < value
					) {
						value = valueElement.dataset.animQuantityMax
					}
				} else {
					--value
					if (+valueElement.dataset.animQuantityMin) {
						if (+valueElement.dataset.animQuantityMin > value) {
							value = valueElement.dataset.animQuantityMin
						}
					} else if (value < 1) {
						value = 1
					}
				}
				targetElement
					.closest('[data-anim-quantity]')
					.querySelector('[data-anim-quantity-value]').value = value
			}
		} else if (type === 'input') {
			if (targetElement.closest('[data-anim-quantity-value]')) {
				const valueElement = targetElement.closest('[data-anim-quantity-value]')
				valueElement.value == 0 || /[^0-9]/gi.test(valueElement.value)
					? (valueElement.value = 1)
					: null
			}
		}
	}
}
document.querySelector('[data-anim-quantity]')
	? window.addEventListener('load', formQuantity)
	: null
