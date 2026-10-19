# index · init Services Sticky Stack

ID: fx-73ea221bffa1

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/). Trigger: Scroll position / viewport progression. Target: .services__stack. Status: target found · motion unverified.

## Description
Visual treatment for .services__stack. const stack = document.querySelector('.services__stack') if (!stack) return ensureStickyParentsAreValid() const cards = Array.from(stack.querySelectorAll('.service-card')) if (!cards.length) return const reduced = prefersReducedMotion() const mm = gsap.matchMedia() const createdTriggers = [] // Reveal inner/content only (never animate the sticky element itself) if (!reduced) { cards.forEach(card => { const target = card.querySelector('.service-ca

Record type: motion or transition. Category: WebGL & shaders / WebGL and shader effects.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js:140](../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) (through line 267). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, WebGL / Three.js, requestAnimationFrame

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/jagadeeswar-reddy-kannam-main/ on the library server. To reuse the exact scene in another site, copy public/projects/jagadeeswar-reddy-kannam-main, source-references/jagadeeswar-reddy-kannam-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. const cards = Array.from(stack.querySelectorAll('.service-card'))
2. const st = gsap.from(target, {
3. duration: 0.8,
4. ease: 'circ.out',
5. start: 'top 85%',
6. card.style.transform = 'none'
7. card.style.transform = 'none'
8. card.style.transform = ''
9. card.style.transform = ''

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-73ea221bffa1/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-73ea221bffa1/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function initServicesStickyStack() {
	const stack = document.querySelector('.services__stack')
	if (!stack) return

	ensureStickyParentsAreValid()

	const cards = Array.from(stack.querySelectorAll('.service-card'))
	if (!cards.length) return

	const reduced = prefersReducedMotion()
	const mm = gsap.matchMedia()
	const createdTriggers = []

	// Reveal inner/content only (never animate the sticky element itself)
	if (!reduced) {
		cards.forEach(card => {
			const target =
				card.querySelector('.service-card__inner') ||
				card.querySelector('.service-card__content') ||
				card

			const st = gsap.from(target, {
				y: 120,
				autoAlpha: 0,
				duration: 0.8,
				ease: 'circ.out',
				scrollTrigger: {
					trigger: card,
					start: 'top 85%',
					once: true,
				},
			}).scrollTrigger

			if (st) createdTriggers.push(st)
		})
	}

	// Compute header height for stacked sticky offsets
	const computeHeadHeight = () => {
		const first = cards[0]
		const title = first.querySelector('.service-card__title')
		if (!title) return 96

		const titleRect = title.getBoundingClientRect()
		const cardCS = getComputedStyle(first)
		const pt = parseFloat(cardCS.paddingTop) || 0
		const extraBottom = 22

		return Math.max(70, Math.round(pt + titleRect.height + extraBottom))
	}

	const applyDesktop = () => {
		const len = cards.length
		const headH = computeHeadHeight()

		cards.forEach((card, i) => {
			card.style.position = 'sticky'
			card.style.top = `${i * headH}px`
			card.style.marginBottom = `${(len - i - 1) * headH}px`
			card.style.transform = 'none'
			card.style.willChange = 'auto'
		})
	}

	const applyMobile = () => {
		cards.forEach(card => {
			card.style.position = 'sticky'
			card.style.top = '0px'
			card.style.marginBottom = '0px'
			card.style.transform = 'none'
			card.style.willChange = 'auto'
		})
	}

	mm.add('(min-width: 48rem)', () => {
		requestAnimationFrame(() => {
			applyDesktop()
			requestAnimationFrame(() => ScrollTrigger.refresh())
		})

		let t = 0
		const onResize = () => {
			clearTimeout(t)
			t = setTimeout(() => {
				requestAnimationFrame(() => {
					applyDesktop()
					requestAnimationFrame(() => ScrollTrigger.refresh())
				})
			}, 150)
		}

		window.addEventListener('resize', onResize)

		return () => {
			window.removeEventListener('resize', onResize)
			cards.forEach(card => {
				card.style.position = ''
				card.style.top = ''
				card.style.marginBottom = ''
				card.style.transform = ''
				card.style.willChange = ''
			})
		}
	})

	mm.add('(max-width: 47.999rem)', () => {
		requestAnimationFrame(() => {
			applyMobile()
			requestAnimationFrame(() => ScrollTrigger.refresh())
		})

		return () => {
			cards.forEach(card => {
				card.style.position = ''
				card.style.top = ''
				card.style.marginBottom = ''
				card.style.transform = ''
				card.style.willChange = ''
			})
		}
	})

	return () => {
		createdTriggers.forEach(t => t.kill())
		mm.kill()
	}
}

```

## Customization
- `duration: 0.8`
- `ease: 'circ.out'`

Keep timing relationships, layering and rendering technique intact. Change project content through the source configuration; preserve external hook/provider dependencies.

## Performance and accessibility
Preserve the source cleanup for rAF, observers, GSAP contexts, event listeners and WebGL resources. Run one heavy scene at a time. Keep compositor-friendly transforms where the source uses them; do not substitute opacity/transforms for shaders, canvas, masks or scroll geometry.

Inspect the original reduced-motion branch and keyboard states in the source. Where absent, add an explicit reduced-motion mode that presents readable final content and bypasses decorative continuous motion. Do not assume the original implements reduced motion. Keep focus indicators and provide controls for auto-running content.

Retain original breakpoints and source viewport conditions. The responsive preview changes the iframe viewport; record any source mobile fallback separately.

Source interaction issues: []

## Fidelity and verification limits
The live preview uses the original source scene and local assets. It is a context preview, not proof that this individual source span is active. Next browser adapters and missing external resources are disclosed separately.



No compile-time blocker recorded; inspect the runtime verification before claiming this effect works.

## AI reproduction
[Use the reproduction skill](../skills/fx-73ea221bffa1/SKILL.md).
