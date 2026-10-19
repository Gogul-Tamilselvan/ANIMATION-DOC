---
name: fx-3c2ba3667132
description: "Recreate // LAYOUT display: flex; align items: center; justify content: center; // SIZE @include adaptive Value('width', 50, 30); @include  visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# // LAYOUT display: flex; align items: center; justify content: center; // SIZE @include adaptive Value('width', 50, 30); @include  visual treatment

Use the [implementation guide](../../documentation/fx-3c2ba3667132.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.scss) around lines 675–692; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `// LAYOUT
	display: flex;
	align-items: center;
	justify-content: center;

	// SIZE
	@include adaptiveValue('width', 50, 30);
	@include adaptiveValue('height', 60, 40);

	// EFFECTS
	transform: rotate(90deg);
	transition: transform 1s cubic-bezier(0.075, 0.82, 0.165, 1);

	&.active`.

- transform: rotate(-90deg);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-3c2ba3667132/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
