# index · init Inner Reveals Once

ID: fx-8f9efe4b9f50

## Visual preview
[Open the original live scene](/p/Minimalistic-main/). Trigger: Scroll position / viewport progression. Target: .inner. Status: target found · motion unverified.

## Description
Visual treatment for .inner. const inners = Array.from(document.querySelectorAll('.inner')) inners.forEach(inner => { // Hero is animated separately if (inner.closest('.hero')) return const subtitle = inner.querySelector('.inner__subtitle') const title = inner.querySelector('.inner__title') const introLines = Array.from(inner.querySelectorAll('.inner__intro p')) // Ensure CSS transforms do not conflict with GSAP if (title) title.style.transform = 'translateY(0)' if (subtitle

Record type: motion or transition. Category: WebGL & shaders / WebGL and shader effects.

## Original source and attribution
[Minimalistic-main/src/components/pages/index/index.js:86](../source-references/Minimalistic-main/src/components/pages/index/index.js) (through line 135). Original project metadata and licensing files are retained in source-references/Minimalistic-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, WebGL / Three.js

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Minimalistic-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Minimalistic-main, source-references/Minimalistic-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. const inners = Array.from(document.querySelectorAll('.inner'))
2. const introLines = Array.from(inner.querySelectorAll('.inner__intro p'))
3. // Ensure CSS transforms do not conflict with GSAP
4. if (title) title.style.transform = 'translateY(0)'
5. const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
6. if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.55 }, 0)
7. if (title) tl.to(title, { autoAlpha: 1, yPercent: 0, duration: 0.9 }, 0.05)
8. tl.to(
9. duration: 0.45,
10. stagger: 0.08,
11. ease: 'power2.out',
12. if (subtitle) gsap.set(subtitle, { clearProps: 'transform' })
13. if (introLines.length) gsap.set(introLines, { clearProps: 'transform' })
14. start: 'top 80%',

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-8f9efe4b9f50/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-8f9efe4b9f50/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function initInnerRevealsOnce() {
	const inners = Array.from(document.querySelectorAll('.inner'))

	inners.forEach(inner => {
		// Hero is animated separately
		if (inner.closest('.hero')) return

		const subtitle = inner.querySelector('.inner__subtitle')
		const title = inner.querySelector('.inner__title')
		const introLines = Array.from(inner.querySelectorAll('.inner__intro p'))

		// Ensure CSS transforms do not conflict with GSAP
		if (title) title.style.transform = 'translateY(0)'

		if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 14 })
		if (title) gsap.set(title, { autoAlpha: 0, yPercent: 110 })
		if (introLines.length) gsap.set(introLines, { autoAlpha: 0, y: 10 })

		const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })

		if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.55 }, 0)
		if (title) tl.to(title, { autoAlpha: 1, yPercent: 0, duration: 0.9 }, 0.05)
		if (introLines.length) {
			tl.to(
				introLines,
				{
					autoAlpha: 1,
					y: 0,
					duration: 0.45,
					stagger: 0.08,
					ease: 'power2.out',
				},
				0.25
			)
		}

		tl.add(() => {
			if (subtitle) gsap.set(subtitle, { clearProps: 'transform' })
			if (introLines.length) gsap.set(introLines, { clearProps: 'transform' })
		})

		ScrollTrigger.create({
			trigger: inner,
			start: 'top 80%',
			once: true,
			onEnter: () => tl.play(0),
		})
	})
}

```

## Customization
- `ease: 'power3.out' `
- `duration: 0.55 `
- `duration: 0.9 `
- `duration: 0.45`
- `stagger: 0.08`
- `ease: 'power2.out'`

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
[Use the reproduction skill](../skills/fx-8f9efe4b9f50/SKILL.md).
