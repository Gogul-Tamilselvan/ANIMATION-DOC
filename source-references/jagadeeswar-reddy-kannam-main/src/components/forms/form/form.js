// Connecting functionality
import { gotoBlock, ANIM } from '@js/common/functions.js'
// Connecting the form module functionality
import { formValidate } from '../_functions.js'

import './form.scss'

function formInit() {
	// Form submission
	function formSubmit() {
		const forms = document.forms
		if (forms.length) {
			for (const form of forms) {
				// Disable built-in validation
				!form.hasAttribute('data-anim-form-novalidate')
					? form.setAttribute('novalidate', true)
					: null
				// Submit event
				form.addEventListener('submit', function (e) {
					const form = e.target
					formSubmitAction(form, e)
				})
				// Reset event
				form.addEventListener('reset', function (e) {
					const form = e.target
					formValidate.formClean(form)
				})
			}
		}
		async function formSubmitAction(form, e) {
			const error = formValidate.getErrors(form)
			if (error === 0) {
				if (form.dataset.animForm === 'ajax') {
					// If ajax mode
					e.preventDefault()
					const formAction = form.getAttribute('action')
						? form.getAttribute('action').trim()
						: '#'
					const formMethod = form.getAttribute('method')
						? form.getAttribute('method').trim()
						: 'GET'
					const formData = new FormData(form)
					form.classList.add('--sending')
					const response = await fetch(formAction, {
						method: formMethod,
						body: formData,
					})
					if (response.ok) {
						let responseResult = await response.json()
						form.classList.remove('--sending')
						formSent(form, responseResult)
					} else {
						ANIM('_ANIM_FORM_AJAX_ERR')
						form.classList.remove('--sending')
					}
				} else if (form.dataset.animForm === 'dev') {
					// If development mode
					e.preventDefault()
					formSent(form)
				}
			} else {
				e.preventDefault()
				if (
					form.querySelector('.--form-error') &&
					form.hasAttribute('data-anim-form-gotoerr')
				) {
					const formGoToErrorClass = form.dataset.animFormGotoerr
						? form.dataset.animFormGotoerr
						: '.--form-error'
					gotoBlock(formGoToErrorClass)
				}
			}
		}
		// Actions after form submission
		function formSent(form, responseResult = ``) {
			// Create a form submission event
			document.dispatchEvent(
				new CustomEvent('formSent', {
					detail: {
						form: form,
					},
				})
			)
			// Show popup if the popup module is enabled
			// and settings are specified for the form
			setTimeout(() => {
				if (window.animPopup) {
					const popup = form.dataset.animFormPopup
					popup ? window.animPopup.open(popup) : null
				}
			}, 0)
			// Clear the form
			formValidate.formClean(form)
			// Log to console
			ANIM(`_ANIM_FORM_SEND`)
		}
	}
	// Working with form fields
	function formFieldsInit() {
		document.body.addEventListener('focusin', function (e) {
			const targetElement = e.target
			if (
				targetElement.tagName === 'INPUT' ||
				targetElement.tagName === 'TEXTAREA'
			) {
				if (!targetElement.hasAttribute('data-anim-form-nofocus')) {
					targetElement.classList.add('--form-focus')
					targetElement.parentElement.classList.add('--form-focus')
				}
				targetElement.hasAttribute('data-anim-form-validatenow')
					? formValidate.removeError(targetElement)
					: null
			}
		})
		document.body.addEventListener('focusout', function (e) {
			const targetElement = e.target
			if (
				targetElement.tagName === 'INPUT' ||
				targetElement.tagName === 'TEXTAREA'
			) {
				if (!targetElement.hasAttribute('data-anim-form-nofocus')) {
					targetElement.classList.remove('--form-focus')
					targetElement.parentElement.classList.remove('--form-focus')
				}
				// Instant validation
				targetElement.hasAttribute('data-anim-form-validatenow')
					? formValidate.validateInput(targetElement)
					: null
			}
		})
	}
	formSubmit()
	formFieldsInit()
}
document.querySelector('[data-anim-form]')
	? window.addEventListener('load', formInit)
	: nullъ
