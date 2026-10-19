// Popup module
// Snippet (HTML): pl

// Import  functionality
import {
	isMobile,
	bodyLockStatus,
	bodyLock,
	bodyUnlock,
	bodyLockToggle,
	ANIM,
} from '@js/common/functions.js'

// Popup class
class Popup {
	constructor(options) {
		let config = {
			logging: true,
			init: true,
			// For buttons
			attributeOpenButton: 'data-anim-popup-link', // Attribute for the button that opens the popup
			attributeCloseButton: 'data-anim-popup-close', // Attribute for the button that closes the popup
			// For fixed elements
			fixElementSelector: '[data-anim-lp]', // Attribute for elements with left padding (fixed elements)
			// For the popup element
			attributeMain: 'data-anim-popup',
			youtubeAttribute: 'data-anim-popup-youtube', // Attribute for the YouTube code
			youtubePlaceAttribute: 'data-anim-popup-youtube-place', // Attribute for inserting the YouTube video
			setAutoplayYoutube: true,
			// Class changes
			classes: {
				popup: 'popup',
				// popupWrapper: 'popup__wrapper',
				popupContent: 'data-anim-popup-body',
				popupActive: 'data-anim-popup-active', // Added to the popup when it is opened
				bodyActive: 'data-anim-popup-open', // Added to the body when the popup is open
			},
			focusCatch: true, // Keep focus trapped inside the popup
			closeEsc: true, // Close on ESC
			bodyLock: true, // Lock scrolling
			hashSettings: {
				location: true, // Hash in the address bar
				goHash: true, // Open if hash exists in the address bar
			},
			on: {
				// Events
				beforeOpen: function () {},
				afterOpen: function () {},
				beforeClose: function () {},
				afterClose: function () {},
			},
		}

		this.youTubeCode
		this.isOpen = false

		// Current window
		this.targetOpen = {
			selector: false,
			element: false,
		}

		// Previously opened
		this.previousOpen = {
			selector: false,
			element: false,
		}

		// Last closed
		this.lastClosed = {
			selector: false,
			element: false,
		}

		this._dataValue = false
		this.hash = false

		this._reopen = false
		this._selectorOpen = false

		this.lastFocusEl = false
		this._focusEl = [
			'a[href]',
			'input:not([disabled]):not([type="hidden"]):not([aria-hidden])',
			'button:not([disabled]):not([aria-hidden])',
			'select:not([disabled]):not([aria-hidden])',
			'textarea:not([disabled]):not([aria-hidden])',
			'area[href]',
			'iframe',
			'object',
			'embed',
			'[contenteditable]',
			'[tabindex]:not([tabindex^="-"])',
		]

		// this.options = Object.assign(config, options);
		this.options = {
			...config,
			...options,
			classes: {
				...config.classes,
				...options?.classes,
			},
			hashSettings: {
				...config.hashSettings,
				...options?.hashSettings,
			},
			on: {
				...config.on,
				...options?.on,
			},
		}

		this.bodyLock = false

		this.options.init ? this.initPopups() : null
	}

	initPopups() {
		ANIM(`_ANIM_POPUP_START`)

		this.buildPopup()
		this.eventsPopup()
	}

	buildPopup() {}

	eventsPopup() {
		// Click on the whole document
		document.addEventListener(
			'click',
			function (e) {
				// Click on the "open" button
				const buttonOpen = e.target.closest(
					`[${this.options.attributeOpenButton}]`
				)
				if (buttonOpen) {
					e.preventDefault()
					this._dataValue = buttonOpen.getAttribute(
						this.options.attributeOpenButton
					)
						? buttonOpen.getAttribute(this.options.attributeOpenButton)
						: 'error'
					this.youTubeCode = buttonOpen.getAttribute(
						this.options.youtubeAttribute
					)
						? buttonOpen.getAttribute(this.options.youtubeAttribute)
						: null

					if (this._dataValue !== 'error') {
						if (!this.isOpen) this.lastFocusEl = buttonOpen
						this.targetOpen.selector = `${this._dataValue}`
						this._selectorOpen = true
						this.open()
						return
					} else {
						ANIM(`_ANIM_POPUP_NOATTR`)
					}
					return
				}

				// Close when clicking outside (popup__wrapper) and by close button (popup__close)
				const buttonClose = e.target.closest(
					`[${this.options.attributeCloseButton}]`
				)
				if (
					buttonClose ||
					(!e.target.closest(`[${this.options.classes.popupContent}]`) &&
						this.isOpen)
				) {
					e.preventDefault()
					this.close()
					return
				}
			}.bind(this)
		)

		// Close on ESC
		document.addEventListener(
			'keydown',
			function (e) {
				if (
					this.options.closeEsc &&
					e.which == 27 &&
					e.code === 'Escape' &&
					this.isOpen
				) {
					e.preventDefault()
					this.close()
					return
				}
				if (this.options.focusCatch && e.which == 9 && this.isOpen) {
					this._focusCatch(e)
					return
				}
			}.bind(this)
		)

		// Open by hash
		if (this.options.hashSettings.goHash) {
			// Watch address bar changes
			window.addEventListener(
				'hashchange',
				function () {
					if (window.location.hash) {
						this._openToHash()
					} else {
						this.close(this.targetOpen.selector)
					}
				}.bind(this)
			)

			if (window.location.hash) {
				this._openToHash()
			}
		}
	}

	open(selectorValue) {
		if (bodyLockStatus) {
			// If lock mode was enabled before opening the popup
			this.bodyLock =
				document.documentElement.hasAttribute('data-anim-scrolllock') &&
				!this.isOpen
					? true
					: false

			// If selector value is provided (selector is configured in options)
			if (
				selectorValue &&
				typeof selectorValue === 'string' &&
				selectorValue.trim() !== ''
			) {
				this.targetOpen.selector = selectorValue
				this._selectorOpen = true
			}

			if (this.isOpen) {
				this._reopen = true
				this.close()
			}

			if (!this._selectorOpen)
				this.targetOpen.selector = this.lastClosed.selector
			if (!this._reopen) this.previousActiveElement = document.activeElement

			this.targetOpen.element = document.querySelector(
				`[${this.options.attributeMain}=${this.targetOpen.selector}]`
			)

			if (this.targetOpen.element) {
				// YouTube
				const codeVideo =
					this.youTubeCode ||
					this.targetOpen.element.getAttribute(
						`${this.options.youtubeAttribute}`
					)
				if (codeVideo) {
					const urlVideo = `https://www.youtube.com/embed/${codeVideo}?rel=0&showinfo=0&autoplay=1`
					const iframe = document.createElement('iframe')
					const autoplay = this.options.setAutoplayYoutube ? 'autoplay;' : ''
					iframe.setAttribute('allowfullscreen', '')
					iframe.setAttribute('allow', `${autoplay}; encrypted-media`)
					iframe.setAttribute('src', urlVideo)

					if (
						!this.targetOpen.element.querySelector(
							`[${this.options.youtubePlaceAttribute}]`
						)
					) {
						this.targetOpen.element
							.querySelector('[data-anim-popup-content]')
							.setAttribute(`${this.options.youtubePlaceAttribute}`, '')
					}

					this.targetOpen.element
						.querySelector(`[${this.options.youtubePlaceAttribute}]`)
						.appendChild(iframe)
				}

				if (this.options.hashSettings.location) {
					// Get hash and set it
					this._getHash()
					this._setHash()
				}

				// Before open
				this.options.on.beforeOpen(this)

				// Custom event before opening
				document.dispatchEvent(
					new CustomEvent('beforePopupOpen', {
						detail: { popup: this },
					})
				)

				this.targetOpen.element.setAttribute(
					this.options.classes.popupActive,
					''
				)
				document.documentElement.setAttribute(
					this.options.classes.bodyActive,
					''
				)

				if (!this._reopen) {
					!this.bodyLock ? bodyLock() : null
				} else {
					this._reopen = false
				}

				this.targetOpen.element.setAttribute('aria-hidden', 'false')

				// Remember this opened window as the last opened
				this.previousOpen.selector = this.targetOpen.selector
				this.previousOpen.element = this.targetOpen.element

				this._selectorOpen = false
				this.isOpen = true

				setTimeout(() => {
					this._focusTrap()
				}, 50)

				// After open
				this.options.on.afterOpen(this)

				// Custom event after opening
				document.dispatchEvent(
					new CustomEvent('afterPopupOpen', {
						detail: { popup: this },
					})
				)

				ANIM(`_ANIM_POPUP_OPEN`, this.targetOpen.selector)
			} else {
				ANIM(`_ANIM_POPUP_NOPOPUP`)
			}
		}
	}

	close(selectorValue) {
		if (
			selectorValue &&
			typeof selectorValue === 'string' &&
			selectorValue.trim() !== ''
		) {
			this.previousOpen.selector = selectorValue
		}

		if (!this.isOpen || !bodyLockStatus) {
			return
		}

		// Before close
		this.options.on.beforeClose(this)

		// Custom event before closing
		document.dispatchEvent(
			new CustomEvent('beforePopupClose', {
				detail: { popup: this },
			})
		)

		// YouTube
		if (
			this.targetOpen.element.querySelector(
				`[${this.options.youtubePlaceAttribute}]`
			)
		) {
			setTimeout(() => {
				this.targetOpen.element.querySelector(
					`[${this.options.youtubePlaceAttribute}]`
				).innerHTML = ''
			}, 500)
		}

		this.previousOpen.element.removeAttribute(this.options.classes.popupActive)
		// aria-hidden
		this.previousOpen.element.setAttribute('aria-hidden', 'true')

		if (!this._reopen) {
			document.documentElement.removeAttribute(this.options.classes.bodyActive)
			!this.bodyLock ? bodyUnlock() : null
			this.isOpen = false
		}

		// Clear address bar hash
		this._removeHash()

		if (this._selectorOpen) {
			this.lastClosed.selector = this.previousOpen.selector
			this.lastClosed.element = this.previousOpen.element
		}

		// After close
		this.options.on.afterClose(this)

		// Custom event after closing
		document.dispatchEvent(
			new CustomEvent('afterPopupClose', {
				detail: { popup: this },
			})
		)

		setTimeout(() => {
			this._focusTrap()
		}, 50)

		ANIM(`_ANIM_POPUP_CLOSE`, this.previousOpen.selector)
	}

	// Get hash
	_getHash() {
		if (this.options.hashSettings.location) {
			this.hash = `#${this.targetOpen.selector}`
		}
	}

	_openToHash() {
		let classInHash = window.location.hash.replace('#', '')

		const openButton = document.querySelector(
			`[${this.options.attributeOpenButton}="${classInHash}"]`
		)
		if (openButton) {
			this.youTubeCode = openButton.getAttribute(this.options.youtubeAttribute)
				? openButton.getAttribute(this.options.youtubeAttribute)
				: null
		}

		if (classInHash) this.open(classInHash)
	}

	// Set hash
	_setHash() {
		history.pushState('', '', this.hash)
	}

	_removeHash() {
		history.pushState('', '', window.location.href.split('#')[0])
	}

	_focusCatch(e) {
		const focusable = this.targetOpen.element.querySelectorAll(this._focusEl)
		const focusArray = Array.prototype.slice.call(focusable)
		const focusedIndex = focusArray.indexOf(document.activeElement)

		if (e.shiftKey && focusedIndex === 0) {
			focusArray[focusArray.length - 1].focus()
			e.preventDefault()
		}
		if (!e.shiftKey && focusedIndex === focusArray.length - 1) {
			focusArray[0].focus()
			e.preventDefault()
		}
	}

	_focusTrap() {
		const focusable = this.previousOpen.element.querySelectorAll(this._focusEl)
		if (!this.isOpen && this.lastFocusEl) {
			this.lastFocusEl.focus()
		} else {
			focusable[0].focus()
		}
	}
}

// Run
document.querySelector('[data-anim-popup]')
	? window.addEventListener('load', () => (window.animPopup = new Popup({})))
	: null
