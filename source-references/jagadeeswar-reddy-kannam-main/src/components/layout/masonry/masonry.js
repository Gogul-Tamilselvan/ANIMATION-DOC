// Import  functionality
import { ANIM } from '@js/common/functions.js'

// Import the add-on
import Isotope from 'isotope-layout/js/isotope.js'

// Import styles
import './masonry.scss'

// Run
function masonryRun() {
	document.addEventListener('click', documentActions)

	const isotope = document.querySelector('[data-anim-masonry]')
	const isotopeItems = new Isotope(isotope, {
		itemSelector: '[data-anim-masonry-item]',
		masonry: {
			fitWidth: true,
			gutter: 20,
		},
	})

	// Filter functionality
	function documentActions(e) {
		const targetElement = e.target

		if (targetElement.closest('[data-anim-masonry-filter-link]')) {
			const filterItem = targetElement.closest('[data-anim-masonry-filter-link]')
			const filterValue = filterItem.dataset.animMasonryFilterLink
			const filterActiveItem = document.querySelector(
				'[data-anim-masonry-filter-link].--active'
			)

			filterValue === '*'
				? isotopeItems.arrange({ filter: `` })
				: isotopeItems.arrange({
						filter: `[data-anim-masonry-filter="${filterValue}"]`,
				  })

			filterActiveItem.classList.remove('--active')
			filterItem.classList.add('--active')

			e.preventDefault()
		}
	}
}

document.querySelector('[data-anim-masonry]')
	? window.addEventListener('load', masonryRun)
	: null
