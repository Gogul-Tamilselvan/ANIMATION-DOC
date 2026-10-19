// Import  functionality
import { ANIM, getDigFormat } from '@js/common/functions.js'

// Digits counter animation module
export function digitsCounter() {
	// Init function
	function digitsCountersInit(digitsCountersItems) {
		const digitsCounters = digitsCountersItems
			? digitsCountersItems
			: document.querySelectorAll('[data-anim-digcounter]')

		if (digitsCounters.length) {
			ANIM('_ANIM_DIGCOUNTER_ANIM')

			digitsCounters.forEach(digitsCounter => {
				// Reset
				if (digitsCounter.hasAttribute('data-anim-digcounter-go')) return

				digitsCounter.setAttribute('data-anim-digcounter-go', '')
				digitsCounter.dataset.animDigcounter = digitsCounter.innerHTML
				digitsCounter.innerHTML = `0`

				// Animate
				digitsCountersAnimate(digitsCounter)
			})
		}
	}

	// Animation function
	function digitsCountersAnimate(digitsCounter) {
		let startTimestamp = null

		const duration = parseFloat(digitsCounter.dataset.animDigcounterSpeed)
			? parseFloat(digitsCounter.dataset.animDigcounterSpeed)
			: 1000

		const startValue = parseFloat(digitsCounter.dataset.animDigcounter)

		const format = digitsCounter.dataset.animDigcounterFormat
			? digitsCounter.dataset.animDigcounterFormat
			: ' '

		const startPosition = 0

		const step = timestamp => {
			if (!startTimestamp) startTimestamp = timestamp

			const progress = Math.min((timestamp - startTimestamp) / duration, 1)
			const value = Math.floor(progress * (startPosition + startValue))

			digitsCounter.innerHTML =
				typeof digitsCounter.dataset.animDigcounterFormat !== 'undefined'
					? getDigFormat(value, format)
					: value

			if (progress < 1) {
				window.requestAnimationFrame(step)
			} else {
				digitsCounter.removeAttribute('data-anim-digcounter-go')
			}
		}

		window.requestAnimationFrame(step)
	}

	function digitsCounterAction(e) {
		const entry = e.detail.entry
		const targetElement = entry.target

		if (
			targetElement.querySelectorAll('[data-anim-digcounter]').length &&
			!targetElement.querySelectorAll('[data-anim-watcher]').length &&
			entry.isIntersecting
		) {
			digitsCountersInit(
				targetElement.querySelectorAll('[data-anim-digcounter]')
			)
		}
	}

	document.addEventListener('watcherCallback', digitsCounterAction)
}

document.querySelector('[data-anim-digcounter]')
	? window.addEventListener('load', digitsCounter)
	: null
