---
name: fx-8a7e29a2beb1
description: "Recreate index · position Horizontally from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · position Horizontally

Use the [implementation guide](../../documentation/fx-8a7e29a2beb1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) around lines 977–1018; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- function positionHorizontally() {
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

Keep the original GSAP / ScrollTrigger / WebGL / Three.js / requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-8a7e29a2beb1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
