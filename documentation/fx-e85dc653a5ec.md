# index · loop

ID: fx-e85dc653a5ec

## Visual preview
[Open the original live scene](/p/Minimalistic-main/). Trigger: Scroll position / viewport progression. Target: scene-level / no safe unique DOM selector. Status: scene-level implementation · unverified.

## Description
index · loop. Source-scoped behavior; retain its original surrounding component and configuration when extracting.

Record type: motion or transition. Category: WebGL & shaders / WebGL and shader effects.

## Original source and attribution
[Minimalistic-main/src/components/pages/index/index.js:1078](../source-references/Minimalistic-main/src/components/pages/index/index.js) (through line 1098). Original project metadata and licensing files are retained in source-references/Minimalistic-main. No new license is granted for source, brands, fonts or media.

## Technology and setup
GSAP, ScrollTrigger, WebGL / Three.js, requestAnimationFrame

Run npm ci in the animation-library folder, then npm start. The copied source tree is independent of the original workspace projects. Open /p/Minimalistic-main/ on the library server. To reuse the exact scene in another site, copy public/projects/Minimalistic-main, source-references/Minimalistic-main, public/preview-runtime.js and the read-only /p asset routing from scripts/server.mjs. To port the effect alone, import the retained original component or extract the source span with its companion styles, assets, state providers and lifecycle; follow the breakdown below. This entry is not certified as a separately isolated component.

Declared original dependencies:

```json
{
  "three": "^0.182.0"
}
```

## Animation breakdown
1. // animation forward on the first frame back.
2. BASE_Y + Math.sin(floatTime * FLOAT_SPEED) * FLOAT_Y

Source conditions: []
Related files: Inspect the imports in the complete source file.

## Reusable implementation
[Context player](../animations/webgl-shaders/fx-e85dc653a5ec/implementation.mjs) preserves the original scene, exposes replay through remount and supports pause, resume, speed and focus through the shared player API. Use it when keeping the entire source scene is appropriate. The full original implementation is retained at the source link; the source excerpt below is not necessarily independent of its module.

```js
import mount from '../animations/webgl-shaders/fx-e85dc653a5ec/implementation.mjs';
const player = mount(document.querySelector('#preview'));
player.pause(); player.resume(); player.speed(0.75); player.focus();
// At unmount:
player.destroy();
```

Exact source span:

```javascript
	function loop() {
		rafId = requestAnimationFrame(loop)

		// Clamped so a long pause between menu openings cannot jump the
		// animation forward on the first frame back.
		const dt = Math.min(clock.getDelta(), 0.05)

		if (!reduceMotion) {
			spin += dt * SPIN_SPEED
			spheresContainer.rotation.y = spin

			if (floatEnabled) {
				floatTime += dt
				shapeContainer.position.y =
					BASE_Y + Math.sin(floatTime * FLOAT_SPEED) * FLOAT_Y
			}
		}

		renderer.render(scene, camera)
	}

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
[Use the reproduction skill](../skills/fx-e85dc653a5ec/SKILL.md).
