// Connecting  functionality
import { isMobile, ANIM } from '@js/common/functions.js'

import './darklite.scss'

function getHours() {
	const now = new Date()
	const hours = now.getHours()
	return hours
}

function darkliteInit() {
	// HTML
	const htmlBlock = document.documentElement

	// Get the saved theme
	const saveUserTheme = localStorage.getItem('anim-user-theme')

	let userTheme

	if (document.querySelector('[data-anim-darklite-time]')) {
		// Custom time range
		let customRange = document.querySelector('[data-anim-darklite-time]').dataset
			.animDarkliteTime
		customRange = customRange || '18,5'
		const timeFrom = +customRange.split(',')[0]
		const timeTo = +customRange.split(',')[1]
		console.log(timeFrom)
		// Time-based logic
		userTheme =
			getHours() >= timeFrom && getHours() <= timeTo ? 'dark' : 'light'
	} else {
		// Working with system settings
		if (window.matchMedia) {
			userTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
				? 'dark'
				: 'light'
		}
		window
			.matchMedia('(prefers-color-scheme: dark)')
			.addEventListener('change', e => {
				!saveUserTheme ? changeTheme() : null
			})
	}

	// Change theme on click
	const themeButton = document.querySelector('[data-anim-darklite-set]')
	const resetButton = document.querySelector('[data-anim-darklite-reset]')

	if (themeButton) {
		themeButton.addEventListener('click', function (e) {
			changeTheme(true)
		})
	}
	if (resetButton) {
		resetButton.addEventListener('click', function (e) {
			localStorage.setItem('anim-user-theme', '')
		})
	}
	// Function to add the theme class
	function setThemeClass() {
		htmlBlock.setAttribute(
			`data-anim-darklite-${saveUserTheme ? saveUserTheme : userTheme}`,
			''
		)
	}
	// Add the theme class
	setThemeClass()

	// Theme switch function
	function changeTheme(saveTheme = false) {
		let currentTheme = htmlBlock.hasAttribute('data-anim-darklite-light')
			? 'light'
			: 'dark'
		let newTheme

		if (currentTheme === 'light') {
			newTheme = 'dark'
		} else if (currentTheme === 'dark') {
			newTheme = 'light'
		}
		htmlBlock.removeAttribute(`data-anim-darklite-${currentTheme}`)
		htmlBlock.setAttribute(`data-anim-darklite-${newTheme}`, '')
		saveTheme ? localStorage.setItem('anim-user-theme', newTheme) : null
	}
}
document.querySelector('[data-anim-darklite]')
	? window.addEventListener('load', darkliteInit)
	: null
