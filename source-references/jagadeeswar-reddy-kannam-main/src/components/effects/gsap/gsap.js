// Connecting  functionality
import { ANIM } from '@js/common/functions.js'
// Docs: https://www.npmjs.com/package/gsap
import { gsap, ScrollTrigger, Draggable, MotionPathPlugin } from 'gsap/all'
// Module styles
import './gsap.scss'

function gsapInit() {
	// Example
	const chars = document.querySelectorAll(
		'[data-anim-splittype][data-anim-gsap] .char'
	)
	console.log(chars)
	gsap.from(chars, {
		opacity: 0,
		y: 20,
		duration: 0.5,
		stagger: { amount: 0.5 },
	})
}

document.querySelector('[data-anim-gsap]')
	? window.addEventListener('load', gsapInit)
	: null
