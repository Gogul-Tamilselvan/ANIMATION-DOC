# index · init Footer Animations

ID: fx-c5facbba87ca

## Visual preview
[Open the original live scene](/p/Minimalistic-main/). Trigger: Scroll position / viewport progression. Target: #footer. Status: target found · motion unverified.

## Description
Visual treatment for #footer. const footer = document.querySelector('#footer') if (!footer) return const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false const subtitle = footer.querySelector('.inner__subtitle') const title = footer.querySelector('.inner__title') const introLines = footer.querySelectorAll('.inner__intro p') const contactItems = footer.querySelectorAll('.contact-list__item') const socialLinks = footer.querySelectorAll('.social

Record type: motion or transition. Category: WebGL & shaders / WebGL and shader effects.

## Original source and attribution
[Minimalistic-main/src/components/pages/index/index.js:338](../source-references/Minimalistic-main/src/components/pages/index/index.js) (through line 410). Original project metadata and licensing files are retained in source-references/Minimalistic-main. No new license is granted for source, brands, fonts or media.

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
1. defaults: { ease: 'power2.out' },
2. if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.75 }, 0)
3. if (title) tl.to(title, { autoAlpha: 1, y: 0, duration: 0.95 }, 0.12)
4. tl.to(
5. { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 },
6. tl.to(
7. { autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.14 },
8. tl.fromTo(
9. { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.04, ease: 'power1.out' },
10. start: 'top bottom-=120',

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-c5facbba87ca/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-c5facbba87ca/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function initFooterAnimations() {
	const footer = document.querySelector('#footer')
	if (!footer) return

	const reduced =
		window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false

	const subtitle = footer.querySelector('.inner__subtitle')
	const title = footer.querySelector('.inner__title')
	const introLines = footer.querySelectorAll('.inner__intro p')
	const contactItems = footer.querySelectorAll('.contact-list__item')
	const socialLinks = footer.querySelectorAll('.social__link')
	const links = footer.querySelectorAll('.contact-list__link')

	if (subtitle) gsap.set(subtitle, { autoAlpha: 0, y: 18 })
	if (title) gsap.set(title, { autoAlpha: 0, y: 22 })
	if (introLines.length) gsap.set(introLines, { autoAlpha: 0, y: 14 })

	contactItems.forEach(item => {
		gsap.set(item, {
			autoAlpha: 0,
			y: 22,
		})
	})

	const tl = gsap.timeline({
		paused: true,
		defaults: { ease: 'power2.out' },
	})

	// Header
	if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.75 }, 0)
	if (title) tl.to(title, { autoAlpha: 1, y: 0, duration: 0.95 }, 0.12)

	// Intro lines
	if (introLines.length) {
		tl.to(
			introLines,
			{ autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 },
			0.32
		)
	}

	// Contacts
	tl.to(
		contactItems,
		{ autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.14 },
		0.55
	)

	// Links micro-reveal
	if (!reduced) {
		tl.fromTo(
			[...links, ...socialLinks],
			{ y: 6, autoAlpha: 0.85 },
			{ y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.04, ease: 'power1.out' },
			0.85
		)
	}

	const st = ScrollTrigger.create({
		trigger: '.footer__container',
		start: 'top bottom-=120',
		once: true,
		onEnter: () => tl.play(0),
	})

	return () => {
		st.kill()
		tl.kill()
	}
}

```

## Customization
- `ease: 'power2.out' `
- `duration: 0.75 `
- `duration: 0.95 `
- `duration: 0.7`
- `stagger: 0.12 `
- `duration: 0.95`
- `stagger: 0.14 `
- `duration: 0.55`
- `stagger: 0.04`
- `ease: 'power1.out' `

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
[Use the reproduction skill](../skills/fx-c5facbba87ca/SKILL.md).
