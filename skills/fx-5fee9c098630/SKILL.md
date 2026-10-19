---
name: fx-5fee9c098630
description: "Recreate display: grid; grid template rows: 1fr auto; row gap: 40px; position: fixed; width: 100%; right: 100%; top: 0; overflow: auto; pad visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# display: grid; grid template rows: 1fr auto; row gap: 40px; position: fixed; width: 100%; right: 100%; top: 0; overflow: auto; pad visual treatment

Use the [implementation guide](../../documentation/fx-5fee9c098630.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/header/header.scss) around lines 26–46; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `display: grid;
		grid-template-rows: 1fr auto;
		row-gap: 40px;
		position: fixed;
		width: 100%;
		right: -100%;
		top: 0;
		overflow: auto;
		padding: 150px 15px 30px 40px;
		@include adaptiveValue('padding-top', 150, 100);
		@include adaptiveValue('padding-left', 30, 15, 0, $containerWidth, 768.98);
		height: 100%;
		background-color: $mainColor;
		z-index: 998;
		transition: right 0.6s cubic-bezier(0.76, 0, 0.24, 1);

		@media (min-width: toEm($mobile))`.

- max-width: 50%;
border-left: 0.3px solid $secondaryColor;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-5fee9c098630/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
