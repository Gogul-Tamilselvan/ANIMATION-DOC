// Import  functionality
import {
	ANIM,
	slideUp,
	slideDown,
	slideToggle,
	dataMediaQueries,
} from '@js/common/functions.js'

import './showmore.scss'

export function showMore() {
	const showMoreBlocks = document.querySelectorAll('[data-anim-showmore]')
	let showMoreBlocksRegular
	let mdQueriesArray

	if (showMoreBlocks.length) {
		// Get regular items
		showMoreBlocksRegular = Array.from(showMoreBlocks).filter(function (
			item,
			index,
			self
		) {
			return !item.dataset.animShowmoreMedia
		})

		// Initialize regular items
		showMoreBlocksRegular.length ? initItems(showMoreBlocksRegular) : null

		document.addEventListener('click', showMoreActions)
		window.addEventListener('resize', showMoreActions)

		// Get items with media queries
		mdQueriesArray = dataMediaQueries(showMoreBlocks, 'animShowmoreMedia')
		if (mdQueriesArray && mdQueriesArray.length) {
			mdQueriesArray.forEach(mdQueriesItem => {
				// Event
				mdQueriesItem.matchMedia.addEventListener('change', function () {
					initItems(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia)
				})
			})
			initItemsMedia(mdQueriesArray)
		}
	}

	function initItemsMedia(mdQueriesArray) {
		mdQueriesArray.forEach(mdQueriesItem => {
			initItems(mdQueriesItem.itemsArray, mdQueriesItem.matchMedia)
		})
	}

	function initItems(showMoreBlocks, matchMedia) {
		showMoreBlocks.forEach(showMoreBlock => {
			initItem(showMoreBlock, matchMedia)
		})
	}

	function initItem(showMoreBlock, matchMedia = false) {
		showMoreBlock = matchMedia ? showMoreBlock.item : showMoreBlock

		let showMoreContent = showMoreBlock.querySelectorAll(
			'[data-anim-showmore-content]'
		)
		let showMoreButton = showMoreBlock.querySelectorAll(
			'[data-anim-showmore-button]'
		)

		showMoreContent = Array.from(showMoreContent).filter(
			item => item.closest('[data-anim-showmore]') === showMoreBlock
		)[0]
		showMoreButton = Array.from(showMoreButton).filter(
			item => item.closest('[data-anim-showmore]') === showMoreBlock
		)[0]

		const hiddenHeight = getHeight(showMoreBlock, showMoreContent)

		if (matchMedia.matches || !matchMedia) {
			if (hiddenHeight < getOriginalHeight(showMoreContent)) {
				slideUp(
					showMoreContent,
					0,
					showMoreBlock.classList.contains('--showmore-active')
						? getOriginalHeight(showMoreContent)
						: hiddenHeight
				)
				showMoreButton.hidden = false
			} else {
				slideDown(showMoreContent, 0, hiddenHeight)
				showMoreButton.hidden = true
			}
		} else {
			slideDown(showMoreContent, 0, hiddenHeight)
			showMoreButton.hidden = true
		}
	}

	function getHeight(showMoreBlock, showMoreContent) {
		let hiddenHeight = 0
		const showMoreType = showMoreBlock.dataset.animShowmore
			? showMoreBlock.dataset.animShowmore
			: 'size'
		const rowGap = parseFloat(getComputedStyle(showMoreContent).rowGap)
			? parseFloat(getComputedStyle(showMoreContent).rowGap)
			: 0

		if (showMoreType === 'items') {
			const showMoreTypeValue = showMoreContent.dataset.animShowmoreContent
				? showMoreContent.dataset.animShowmoreContent
				: 3

			const showMoreItems = showMoreContent.children

			for (let index = 1; index < showMoreItems.length; index++) {
				const showMoreItem = showMoreItems[index - 1]
				const marginTop = parseFloat(getComputedStyle(showMoreItem).marginTop)
					? parseFloat(getComputedStyle(showMoreItem).marginTop)
					: 0
				const marginBottom = parseFloat(
					getComputedStyle(showMoreItem).marginBottom
				)
					? parseFloat(getComputedStyle(showMoreItem).marginBottom)
					: 0

				hiddenHeight += showMoreItem.offsetHeight + marginTop
				if (index == showMoreTypeValue) break
				hiddenHeight += marginBottom
			}

			rowGap ? (hiddenHeight += (showMoreTypeValue - 1) * rowGap) : null
		} else {
			const showMoreTypeValue = showMoreContent.dataset.animShowmoreContent
				? showMoreContent.dataset.animShowmoreContent
				: 150

			hiddenHeight = showMoreTypeValue
		}

		return hiddenHeight
	}

	function getOriginalHeight(showMoreContent) {
		let parentHidden
		let hiddenHeight = showMoreContent.offsetHeight

		showMoreContent.style.removeProperty('height')

		if (showMoreContent.closest(`[hidden]`)) {
			parentHidden = showMoreContent.closest(`[hidden]`)
			parentHidden.hidden = false
		}

		let originalHeight = showMoreContent.offsetHeight

		parentHidden ? (parentHidden.hidden = true) : null
		showMoreContent.style.height = `${hiddenHeight}px`

		return originalHeight
	}

	function showMoreActions(e) {
		const targetEvent = e.target
		const targetType = e.type

		if (targetType === 'click') {
			if (targetEvent.closest('[data-anim-showmore-button]')) {
				const showMoreButton = targetEvent.closest('[data-anim-showmore-button]')
				const showMoreBlock = showMoreButton.closest('[data-anim-showmore]')
				const showMoreContent = showMoreBlock.querySelector(
					'[data-anim-showmore-content]'
				)
				const showMoreSpeed = showMoreBlock.dataset.animShowmoreButton
					? showMoreBlock.dataset.animShowmoreButton
					: '500'
				const hiddenHeight = getHeight(showMoreBlock, showMoreContent)

				if (!showMoreContent.classList.contains('--slide')) {
					showMoreBlock.classList.contains('--showmore-active')
						? slideUp(showMoreContent, showMoreSpeed, hiddenHeight)
						: slideDown(showMoreContent, showMoreSpeed, hiddenHeight)

					showMoreBlock.classList.toggle('--showmore-active')
				}
			}
		} else if (targetType === 'resize') {
			showMoreBlocksRegular && showMoreBlocksRegular.length
				? initItems(showMoreBlocksRegular)
				: null
			mdQueriesArray && mdQueriesArray.length
				? initItemsMedia(mdQueriesArray)
				: null
		}
	}
}

window.addEventListener('load', showMore)
