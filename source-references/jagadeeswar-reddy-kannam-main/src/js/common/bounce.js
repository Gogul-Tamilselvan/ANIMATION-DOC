/**
 * Selection bounce.
 *
 * A single delegated implementation so the main menu and the experience
 * section give identical feedback. Opt an element in with `data-anim-bounce`;
 * the visuals live in styles/style.scss.
 */

const BOUNCE_SELECTOR = '[data-anim-bounce]'
const BOUNCE_CLASS = '--bouncing'

function playBounce(element) {
	// A selection can land while the previous bounce is still running. Dropping
	// the class and forcing a style recalculation restarts the animation
	// instead of the browser ignoring the re-add.
	element.classList.remove(BOUNCE_CLASS)
	void element.offsetWidth
	element.classList.add(BOUNCE_CLASS)
}

export function bounceInit() {
	document.addEventListener('click', e => {
		const element = e.target.closest(BOUNCE_SELECTOR)
		element ? playBounce(element) : null
	})

	// Delegated rather than a per-play listener, so repeated selections cannot
	// stack up handlers that later strip the class mid-animation.
	document.addEventListener('animationend', e => {
		e.target.matches?.(BOUNCE_SELECTOR)
			? e.target.classList.remove(BOUNCE_CLASS)
			: null
	})
}
