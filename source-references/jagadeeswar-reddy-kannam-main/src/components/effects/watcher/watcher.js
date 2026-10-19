// Connecting  functionality
import { isMobile, uniqArray, ANIM } from '@js/common/functions.js'

class ScrollWatcher {
	constructor(props) {
		let defaultConfig = {
			logging: true,
		}
		this.config = Object.assign(defaultConfig, props)
		this.observer

		!document.documentElement.hasAttribute('data-anim-watch')
			? this.scrollWatcherRun()
			: null
	}
	// Update the constructor
	scrollWatcherUpdate() {
		this.scrollWatcherRun()
	}
	// Run the constructor
	scrollWatcherRun() {
		//document.documentElement.classList.add('watcher');
		document.documentElement.setAttribute('data-anim-watch', '')
		this.scrollWatcherConstructor(
			document.querySelectorAll('[data-anim-watcher]')
		)
	}
	// Watchers constructor
	scrollWatcherConstructor(items) {
		if (items.length) {
			ANIM(`_ANIM_WATCHER_START_WATCH`, items.length)
			// Make parameters unique
			let uniqParams = uniqArray(
				Array.from(items).map(function (item) {
					// Calculate automatic Threshold
					if (
						item.dataset.animWatcher === 'navigator' &&
						!item.dataset.animWatcherThreshold
					) {
						let valueOfThreshold
						if (item.clientHeight > 2) {
							valueOfThreshold =
								window.innerHeight / 2 / (item.clientHeight - 1)
							if (valueOfThreshold > 1) {
								valueOfThreshold = 1
							}
						} else {
							valueOfThreshold = 1
						}
						item.setAttribute(
							'data-anim-watcher-threshold',
							valueOfThreshold.toFixed(2)
						)
					}
					return `${
						item.dataset.animWatcherRoot ? item.dataset.animWatcherRoot : null
					}|${item.dataset.animWatcherMargin ? item.dataset.animWatcherMargin : '0px'}|${item.dataset.animWatcherThreshold ? item.dataset.animWatcherThreshold : 0}`
				})
			)
			// Get groups of objects with the same parameters,
			// create settings, initialize the observer
			uniqParams.forEach(uniqParam => {
				let uniqParamArray = uniqParam.split('|')
				let paramsWatch = {
					root: uniqParamArray[0],
					margin: uniqParamArray[1],
					threshold: uniqParamArray[2],
				}
				let groupItems = Array.from(items).filter(function (item) {
					let watchRoot = item.dataset.animWatcherRoot
						? item.dataset.animWatcherRoot
						: null
					let watchMargin = item.dataset.animWatcherMargin
						? item.dataset.animWatcherMargin
						: '0px'
					let watchThreshold = item.dataset.animWatcherThreshold
						? item.dataset.animWatcherThreshold
						: 0
					if (
						String(watchRoot) === paramsWatch.root &&
						String(watchMargin) === paramsWatch.margin &&
						String(watchThreshold) === paramsWatch.threshold
					) {
						return item
					}
				})

				let configWatcher = this.getScrollWatcherConfig(paramsWatch)

				// Initialize the observer with its own settings
				this.scrollWatcherInit(groupItems, configWatcher)
			})
		} else {
			ANIM('_ANIM_WATCHER_SLEEP')
		}
	}
	// Settings creation function
	getScrollWatcherConfig(paramsWatch) {
		// Create settings
		let configWatcher = {}
		// Parent within which observation is performed
		if (document.querySelector(paramsWatch.root)) {
			configWatcher.root = document.querySelector(paramsWatch.root)
		} else if (paramsWatch.root !== 'null') {
			ANIM(`_ANIM_WATCHER_NOPARENT`, paramsWatch.root)
		}
		// Trigger margin
		configWatcher.rootMargin = paramsWatch.margin
		if (
			paramsWatch.margin.indexOf('px') < 0 &&
			paramsWatch.margin.indexOf('%') < 0
		) {
			ANIM(`_ANIM_WATCHER_WARN_MARGIN`)
			return
		}
		// Trigger points
		if (paramsWatch.threshold === 'prx') {
			// Parallax mode
			paramsWatch.threshold = []
			for (let i = 0; i <= 1.0; i += 0.005) {
				paramsWatch.threshold.push(i)
			}
		} else {
			paramsWatch.threshold = paramsWatch.threshold.split(',')
		}
		configWatcher.threshold = paramsWatch.threshold
		return configWatcher
	}
	// Function to create a new observer with its own settings
	scrollWatcherCreate(configWatcher) {
		this.observer = new IntersectionObserver((entries, observer) => {
			entries.forEach(entry => {
				this.scrollWatcherCallback(entry, observer)
			})
		}, configWatcher)
	}
	// Function to initialize the observer with its own settings
	scrollWatcherInit(items, configWatcher) {
		// Create a new observer with its own settings
		this.scrollWatcherCreate(configWatcher)
		// Pass elements to the observer
		items.forEach(item => this.observer.observe(item))
	}
	// Function to handle the basic trigger-point actions
	scrollWatcherIntersecting(entry, targetElement) {
		if (entry.isIntersecting) {
			// The object is visible
			// Add class
			!targetElement.classList.contains('--watcher-view')
				? targetElement.classList.add('--watcher-view')
				: null
			ANIM(`_ANIM_WATCHER_VIEW`, targetElement.classList[0])
		} else {
			// The object is not visible
			// Remove class
			targetElement.classList.contains('--watcher-view')
				? targetElement.classList.remove('--watcher-view')
				: null
			ANIM(`_ANIM_WATCHER_NOVIEW`, targetElement.classList[0])
		}
	}
	// Function to stop observing an object
	scrollWatcherOff(targetElement, observer) {
		observer.unobserve(targetElement)
		ANIM(`_ANIM_WATCHER_STOP_WATCH`, targetElement.classList[0])
	}
	// Observation handler function
	scrollWatcherCallback(entry, observer) {
		const targetElement = entry.target
		// Handle the basic trigger-point actions
		this.scrollWatcherIntersecting(entry, targetElement)
		// If the data-watch-once attribute exists, stop observing
		targetElement.hasAttribute('data-anim-watcher-once') && entry.isIntersecting
			? this.scrollWatcherOff(targetElement, observer)
			: null
		// Create a custom callback event
		document.dispatchEvent(
			new CustomEvent('watcherCallback', {
				detail: {
					entry: entry,
				},
			})
		)

		/*
		// Select required objects
		if (targetElement.dataset.animWatcher === 'some value') {
			// write unique specifics
		}
		if (entry.isIntersecting) {
			//The object is visible
		} else {
			//The object is not visible
		}
		*/
	}
}
document.querySelector('[data-anim-watcher]')
	? window.addEventListener('load', () => new ScrollWatcher({}))
	: null
