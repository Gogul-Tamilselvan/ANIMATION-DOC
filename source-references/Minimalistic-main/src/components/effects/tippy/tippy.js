// Connecting  functionality
import { isMobile, ANIM } from '@js/common/functions.js'

// Import from node_modules
import tippy from 'tippy.js'

// Import styles from src/scss/libs
import './tippy.scss'
// Import styles from node_modules
//import 'tippy.js/dist/tippy.css';

// Initialize and add to the modules object
document.querySelector('[data-anim-tippy-content]')
	? tippy('[data-anim-tippy-content]', {})
	: null
