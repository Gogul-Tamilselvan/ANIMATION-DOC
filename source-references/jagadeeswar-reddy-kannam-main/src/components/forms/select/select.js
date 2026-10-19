// Import  functionality
import {
	isMobile,
	slideUp,
	slideDown,
	slideToggle,
	ANIM,
} from '@js/common/functions.js'
// Import form module functionality
import { formValidate } from '../_functions.js'

/*
Documentation:
Snippet (HTML): sel
*/

import './select.scss'

// Select builder class
class SelectConstructor {
	constructor(props, data = null) {
		let defaultConfig = {
			init: true,
			speed: 150,
		}
		this.config = Object.assign(defaultConfig, props)

		// CSS classes of the module
		this.selectClasses = {
			classSelect: 'select', // Main wrapper
			classSelectBody: 'select__body', // Body
			classSelectTitle: 'select__title', // Title
			classSelectValue: 'select__value', // Value inside title
			classSelectLabel: 'select__label', // Label
			classSelectInput: 'select__input', // Input field
			classSelectText: 'select__text', // Text wrapper
			classSelectLink: 'select__link', // Link inside option
			classSelectOptions: 'select__options', // Dropdown list
			classSelectOptionsScroll: 'select__scroll', // Scroll wrapper
			classSelectOption: 'select__option', // Option item
			classSelectContent: 'select__content', // Content inside title
			classSelectRow: 'select__row', // Row
			classSelectData: 'select__asset', // Extra data
			classSelectDisabled: '--select-disabled', // Disabled state
			classSelectTag: '--select-tag', // Tag class
			classSelectOpen: '--select-open', // Dropdown open
			classSelectActive: '--select-active', // Selected
			classSelectFocus: '--select-focus', // Focus state
			classSelectMultiple: '--select-multiple', // Multiple select
			classSelectCheckBox: '--select-checkbox', // Checkbox style
			classSelectOptionSelected: '--select-selected', // Selected option
			classSelectPseudoLabel: '--select-pseudo-label', // Pseudo-label
		}

		this._this = this

		// Init
		if (this.config.init) {
			// Get all selects on the page
			const selectItems = data
				? document.querySelectorAll(data)
				: document.querySelectorAll('select[data-anim-select]')

			if (selectItems.length) {
				this.selectsInit(selectItems)
				ANIM(`_ANIM_SELECT_START`, selectItems.length)
			} else {
				ANIM('_ANIM_SELECT_SLEEP')
			}
		}
	}

	// CSS class constructor
	getSelectClass(className) {
		return `.${className}`
	}

	// Get select elements
	getSelectElement(selectItem, className) {
		return {
			originalSelect: selectItem.querySelector('select'),
			selectElement: selectItem.querySelector(this.getSelectClass(className)),
		}
	}

	// Init all selects
	selectsInit(selectItems) {
		selectItems.forEach((originalSelect, index) => {
			this.selectInit(originalSelect, index + 1)
		})

		// Events
		document.addEventListener('click', this.selectsActions.bind(this))
		document.addEventListener('keydown', this.selectsActions.bind(this))
		document.addEventListener('focusin', this.selectsActions.bind(this))
		document.addEventListener('focusout', this.selectsActions.bind(this))
	}

	// Init single select
	selectInit(originalSelect, index) {
		index ? (originalSelect.dataset.animSelectId = index) : null

		if (originalSelect.options.length) {
			const _this = this

			// Create wrapper
			let selectItem = document.createElement('div')
			selectItem.classList.add(this.selectClasses.classSelect)

			// Insert wrapper before original select
			originalSelect.parentNode.insertBefore(selectItem, originalSelect)
			selectItem.appendChild(originalSelect)

			// Hide native select
			originalSelect.hidden = true

			// Placeholder handling
			if (this.getSelectPlaceholder(originalSelect)) {
				originalSelect.dataset.placeholder =
					this.getSelectPlaceholder(originalSelect).value

				// Label mode
				if (this.getSelectPlaceholder(originalSelect).label.show) {
					const selectItemTitle = this.getSelectElement(
						selectItem,
						this.selectClasses.classSelectTitle
					).selectElement

					selectItemTitle.insertAdjacentHTML(
						'afterbegin',
						`<span class="${this.selectClasses.classSelectLabel}">
							${
								this.getSelectPlaceholder(originalSelect).label.text
									? this.getSelectPlaceholder(originalSelect).label.text
									: this.getSelectPlaceholder(originalSelect).value
							}
						</span>`
					)
				}
			}

			// Build structure
			selectItem.insertAdjacentHTML(
				'beforeend',
				`<div class="${this.selectClasses.classSelectBody}">
					<div hidden class="${this.selectClasses.classSelectOptions}"></div>
				</div>`
			)

			this.selectBuild(originalSelect)

			// Speed
			originalSelect.dataset.animSelectSpeed =
				originalSelect.dataset.animSelectSpeed || this.config.speed

			this.config.speed = +originalSelect.dataset.animSelectSpeed

			// Change event
			originalSelect.addEventListener('change', function (e) {
				_this.selectChange(e)
			})
		}
	}

	// Build pseudo-select
	selectBuild(originalSelect) {
		const selectItem = originalSelect.parentElement

		// Move ID
		if (originalSelect.id) {
			selectItem.id = originalSelect.id
			originalSelect.removeAttribute('id')
		}

		selectItem.dataset.animSelectId = originalSelect.dataset.animSelectId

		// Modifier
		originalSelect.dataset.animSelectModif
			? selectItem.classList.add(
					`select--${originalSelect.dataset.animSelectModif}`
			  )
			: null

		// Multiple
		originalSelect.multiple
			? selectItem.classList.add(this.selectClasses.classSelectMultiple)
			: selectItem.classList.remove(this.selectClasses.classSelectMultiple)

		// Checkbox style
		originalSelect.hasAttribute('data-anim-select-checkbox') &&
		originalSelect.multiple
			? selectItem.classList.add(this.selectClasses.classSelectCheckBox)
			: selectItem.classList.remove(this.selectClasses.classSelectCheckBox)

		// Set title value
		this.setSelectTitleValue(selectItem, originalSelect)

		// Build options
		this.setOptions(selectItem, originalSelect)

		// Search
		originalSelect.hasAttribute('data-anim-select-search')
			? this.searchActions(selectItem)
			: null

		// Open on init
		originalSelect.hasAttribute('data-anim-select-open')
			? this.selectAction(selectItem)
			: null

		// Disabled
		this.selectDisabled(selectItem, originalSelect)
	}

	// Events handler
	selectsActions(e) {
		const t = e.target,
			type = e.type
		const isSelect = t.closest(
			this.getSelectClass(this.selectClasses.classSelect)
		)
		const isTag = t.closest(
			this.getSelectClass(this.selectClasses.classSelectTag)
		)

		if (!isSelect && !isTag) return this.selectsСlose()

		const selectItem =
			isSelect ||
			document.querySelector(
				`.${this.selectClasses.classSelect}[data-anim-select-id="${isTag.dataset.animSelectId}"]`
			)

		const originalSelect = this.getSelectElement(selectItem).originalSelect
		if (originalSelect.disabled) return

		if (type === 'click') {
			const tag = t.closest(
				this.getSelectClass(this.selectClasses.classSelectTag)
			)
			const title = t.closest(
				this.getSelectClass(this.selectClasses.classSelectTitle)
			)
			const option = t.closest(
				this.getSelectClass(this.selectClasses.classSelectOption)
			)

			if (tag) {
				const optionItem = document.querySelector(
					`.${this.selectClasses.classSelect}[data-anim-select-id="${tag.dataset.animSelectId}"]
					.select__option[data-anim-select-value="${tag.dataset.animSelectValue}"]`
				)
				this.optionAction(selectItem, originalSelect, optionItem)
			} else if (title) {
				this.selectAction(selectItem)
			} else if (option) {
				this.optionAction(selectItem, originalSelect, option)
			}
		} else if (type === 'focusin' || type === 'focusout') {
			if (isSelect) {
				selectItem.classList.toggle(
					this.selectClasses.classSelectFocus,
					type === 'focusin'
				)
			}
		} else if (type === 'keydown' && e.code === 'Escape') {
			this.selectsСlose()
		}
	}

	// Close all selects
	selectsСlose(selectOneGroup) {
		const scope = selectOneGroup || document
		const opened = scope.querySelectorAll(
			`.${this.selectClasses.classSelect}.${this.selectClasses.classSelectOpen}`
		)
		opened.forEach(item => this.selectСlose(item))
	}

	// Close single select
	selectСlose(selectItem) {
		const originalSelect = this.getSelectElement(selectItem).originalSelect
		const options = this.getSelectElement(
			selectItem,
			this.selectClasses.classSelectOptions
		).selectElement

		if (!options.classList.contains('--slide')) {
			selectItem.classList.remove(this.selectClasses.classSelectOpen)
			slideUp(options, originalSelect.dataset.animSelectSpeed)
			setTimeout(
				() => (selectItem.style.zIndex = ''),
				originalSelect.dataset.animSelectSpeed
			)
		}
	}

	// Toggle select
	selectAction(selectItem) {
		const originalSelect = this.getSelectElement(selectItem).originalSelect
		const options = this.getSelectElement(
			selectItem,
			this.selectClasses.classSelectOptions
		).selectElement
		const zIndex = originalSelect.dataset.animSelectZIndex || 3

		this.setOptionsPosition(selectItem)

		if (originalSelect.closest('[data-anim-select-one]')) {
			this.selectsСlose(originalSelect.closest('[data-anim-select-one]'))
		}

		if (!options.classList.contains('--slide')) {
			selectItem.classList.toggle(this.selectClasses.classSelectOpen)
			slideToggle(options, originalSelect.dataset.animSelectSpeed)

			selectItem.style.zIndex = selectItem.classList.contains(
				this.selectClasses.classSelectOpen
			)
				? zIndex
				: ''
		}
	}

	// Callback
	selectCallback(selectItem, originalSelect) {
		document.dispatchEvent(
			new CustomEvent('selectCallback', {
				detail: { select: originalSelect },
			})
		)
	}
}

// Init
document.querySelector('select[data-anim-select]')
	? window.addEventListener(
			'load',
			() => (window.animSelect = new SelectConstructor({}))
	  )
	: null
