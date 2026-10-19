# index · position Horizontally

ID: fx-8a7e29a2beb1

## Visual preview
[Open the original live scene](/p/jagadeeswar-reddy-kannam-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
index · position Horizontally. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: WebGL & shaders / WebGL and shader effects.

## Original source and attribution
[jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js:977](../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) (through line 1018). Original project metadata and licensing files are retained in source-references/jagadeeswar-reddy-kannam-main. No new license is granted for source, brands, fonts or media.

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
1. function positionHorizontally() {
		const visibleHeight =
			2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.length()
		const visibleWidth = visibleHeight * camera.aspect
		const scale = BASE_SCALE * currentResponsiveScale
		const maxOffset = Math.max(0, visibleWidth / 2 - modelHalfWidth * scale)

		shapeContainer.position.x = -Math.min(
			visibleWidth * OFFSET_X_RATIO,
			maxOffset
		)
	}

	resize()
	window.addEventListener('resize', () => requestAnimationFrame(resize))

	const resizeObserver = new ResizeObserver(() => requestAnimationFrame(resize))
	resizeObserver.observe(parent)

	// Deliberately dimmer than the hero so the w

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-8a7e29a2beb1/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-8a7e29a2beb1/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
	function positionHorizontally() {
		const visibleHeight =
			2 * Math.tan((camera.fov * Math.PI) / 360) * camera.position.length()
		const visibleWidth = visibleHeight * camera.aspect
		const scale = BASE_SCALE * currentResponsiveScale
		const maxOffset = Math.max(0, visibleWidth / 2 - modelHalfWidth * scale)

		shapeContainer.position.x = -Math.min(
			visibleWidth * OFFSET_X_RATIO,
			maxOffset
		)
	}

	resize()
	window.addEventListener('resize', () => requestAnimationFrame(resize))

	const resizeObserver = new ResizeObserver(() => requestAnimationFrame(resize))
	resizeObserver.observe(parent)

	// Deliberately dimmer than the hero so the white nav links keep their
	// contrast against the panel.
	scene.add(new THREE.AmbientLight(0xffffff, 0.38))

	const light = new THREE.DirectionalLight(0xffffff, 0.65)
	light.position.set(0, 5, -9)
	scene.add(light)

	const clock = new THREE.Clock()
	const reduceMotion = prefersReducedMotion()

	const SPIN_SPEED = 0.12
	const FLOAT_SPEED = 0.45
	const FLOAT_Y = 0.05

	let ready = false
	let floatEnabled = false
	let spin = 0
	let floatTime = 0
	let rafId = 0

	const isOpen = () => docEl.hasAttribute('data-anim-menu-open')

```

## Customization
Follow the concrete values in the source excerpt. Do not invent a universal duration or easing for this effect.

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
[Use the reproduction skill](../skills/fx-8a7e29a2beb1/SKILL.md).
