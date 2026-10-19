// Import  functionality
import {
	addTouchAttr,
	bodyLockStatus,
	bodyLockToggle,
	ANIM,
} from '@js/common/functions.js'

import './menu.scss'


export function menuInit() {
	const btn = document.querySelector('[data-anim-menu-btn]')
	const menu = document.querySelector('[data-anim-menu]')
	if (!btn || !menu) return

	const isOpen = () =>
		document.documentElement.hasAttribute('data-anim-menu-open')

	const open = () => {
		if (!bodyLockStatus) return
		bodyLockToggle()
		document.documentElement.setAttribute('data-anim-menu-open', '')
	}

	const close = () => {
		if (!isOpen()) return
		if (!bodyLockStatus) return
		bodyLockToggle()
		document.documentElement.removeAttribute('data-anim-menu-open')
	}

	
	btn.addEventListener('click', e => {
		e.preventDefault()
		isOpen() ? close() : open()
	})


	document.addEventListener('click', e => {
		if (!isOpen()) return
		if (e.target.closest('[data-anim-menu]')) return
		if (e.target.closest('[data-anim-menu-btn]')) return
		close()
	})


	document.addEventListener('keydown', e => {
		if (e.key === 'Escape') close()
	})
}

window.addEventListener('load', menuInit)

