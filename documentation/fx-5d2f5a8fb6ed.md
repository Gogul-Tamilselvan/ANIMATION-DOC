# index · init Contact Summary

ID: fx-5d2f5a8fb6ed

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/). Trigger: Scroll position / viewport progression. Target: #contact-summary. Status: target found · motion unverified.

## Description
Visual treatment for #contact-summary. const section = document.querySelector('#contact-summary') if (!section) return const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false const quote = section.querySelector('.contact-summary__quote-text') if (!quote) return let split = null let tl = null let played = false // Keep it hidden until it is triggered gsap.set(quote, { autoAlpha: 0 }) const buildAndPlay = () => { if (played) return played = true // Make 

Record type: motion or transition. Category: WebGL & shaders / WebGL and shader effects.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js:569](../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) (through line 645). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, WebGL / Three.js

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/jagadeeswar-reddy-kannam-main/ on the library server. To reuse the exact scene in another site, copy public/projects/jagadeeswar-reddy-kannam-main, source-references/jagadeeswar-reddy-kannam-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. willChange: 'transform,opacity',
2. tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
3. tl.to(split.words, {
4. duration: 0.9,
5. stagger: { each: 0.03, from: 'start' },
6. tl.fromTo(
7. { autoAlpha: 1, y: 0, duration: 0.45 }
8. start: 'top 85%',

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-5d2f5a8fb6ed/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-5d2f5a8fb6ed/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function initContactSummary() {
	const section = document.querySelector('#contact-summary')
	if (!section) return

	const reduced =
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

	const quote = section.querySelector('.contact-summary__quote-text')
	if (!quote) return

	let split = null
	let tl = null
	let played = false

	// Keep it hidden until it is triggered
	gsap.set(quote, { autoAlpha: 0 })

	const buildAndPlay = () => {
		if (played) return
		played = true

		// Make sure it is visible before SplitText mutates the DOM
		gsap.set(quote, { autoAlpha: 1 })

		if (!reduced) {
			split = new SplitText(quote, {
				type: 'lines,words',
				linesClass: 'split-line',
				wordsClass: 'split-word',
			})

			gsap.set(split.lines, { overflow: 'hidden' })
			gsap.set(split.words, {
				yPercent: 120,
				autoAlpha: 0,
				willChange: 'transform,opacity',
			})
		}

		tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

		if (!reduced && split) {
			tl.to(split.words, {
				yPercent: 0,
				autoAlpha: 1,
				duration: 0.9,
				stagger: { each: 0.03, from: 'start' },
				clearProps: 'willChange',
			})
		} else {
			tl.fromTo(
				quote,
				{ autoAlpha: 0, y: 10 },
				{ autoAlpha: 1, y: 0, duration: 0.45 }
			)
		}
	}

	const st = ScrollTrigger.create({
		trigger: section,
		start: 'top 85%',
		once: true,
		onEnter: buildAndPlay,
		onEnterBack: buildAndPlay,
	})

	// If the page loads already past the trigger point, play immediately
	if (st.progress > 0) buildAndPlay()

	return () => {
		st.kill()
		tl?.kill()
		if (split) split.revert()
		split = null
	}
}

```

## Customization
- `ease: 'power3.out' `
- `duration: 0.9`
- `stagger: { each: 0.03`
- `duration: 0.45 `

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
[Use the reproduction skill](../skills/fx-5d2f5a8fb6ed/SKILL.md).
