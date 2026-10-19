// Connecting  functionality
import { ANIM } from '@js/common/functions.js'
// Docs: https://www.npmjs.com/package/split-type
import SplitType from 'split-type'
// Module styles
import './splittype.scss'

function splitType() {
	const splitText = SplitType.create('[data-anim-splittype]', {
		absolute: false,
		tagName: 'div',
		lineClass: 'line',
		wordClass: 'word',
		charClass: 'char',
		splitClass: '',
		types: 'lines, words, chars',
		split: '',
	})
}

document.querySelector('[data-anim-splittype]')
	? window.addEventListener('load', splitType)
	: null
