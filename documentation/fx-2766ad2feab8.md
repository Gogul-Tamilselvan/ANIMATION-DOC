# index · init Scrub Titles

ID: fx-2766ad2feab8

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/). Trigger: Scroll position / viewport progression. Target: #title-service-1. Status: computed state change observed.

## Description
Visual treatment for #title-service-1. const t1 = document.querySelector('#title-service-1') const t2 = document.querySelector('#title-service-2') const t3 = document.querySelector('#title-service-3') const t4 = document.querySelector('#title-service-4') if (t1) gsap.to(t1, { xPercent: 10, scrollTrigger: { trigger: t1, scrub: true } }) if (t2) gsap.to(t2, { xPercent: -20, scrollTrigger: { trigger: t2, scrub: true } }) if (t3) gsap.to(t3, { xPercent: 50, scrollTrigger: { trigger: t3, s

Record type: motion or transition. Category: WebGL & shaders / WebGL and shader effects.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js:415](../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) (through line 430). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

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
1. gsap.to(t1, { xPercent: 10, scrollTrigger: { trigger: t1, scrub: true } })
2. gsap.to(t2, { xPercent: -20, scrollTrigger: { trigger: t2, scrub: true } })
3. gsap.to(t3, { xPercent: 50, scrollTrigger: { trigger: t3, scrub: true } })
4. gsap.to(t4, { xPercent: -45, scrollTrigger: { trigger: t4, scrub: true } })

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-2766ad2feab8/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-2766ad2feab8/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
function initScrubTitles() {
	const t1 = document.querySelector('#title-service-1')
	const t2 = document.querySelector('#title-service-2')
	const t3 = document.querySelector('#title-service-3')
	const t4 = document.querySelector('#title-service-4')

	if (t1)
		gsap.to(t1, { xPercent: 10, scrollTrigger: { trigger: t1, scrub: true } })
	if (t2)
		gsap.to(t2, { xPercent: -20, scrollTrigger: { trigger: t2, scrub: true } })
	if (t3)
		gsap.to(t3, { xPercent: 50, scrollTrigger: { trigger: t3, scrub: true } })
	if (t4)
		gsap.to(t4, { xPercent: -45, scrollTrigger: { trigger: t4, scrub: true } })
}

```

## Customization
- `scrub: true `
- `scrub: true `
- `scrub: true `
- `scrub: true `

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
[Use the reproduction skill](../skills/fx-2766ad2feab8/SKILL.md).
