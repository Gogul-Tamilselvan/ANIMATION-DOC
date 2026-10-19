---
name: fx-ab0151896eb6
description: "Recreate // LAYOUT position: sticky; top: 0; // VISUAL background color: $main Color; border top: 2px solid $op White Color; // EFFECTS tra visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# // LAYOUT position: sticky; top: 0; // VISUAL background color: $main Color; border top: 2px solid $op White Color; // EFFECTS tra visual treatment

Use the [implementation guide](../../documentation/fx-ab0151896eb6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.scss) around lines 130–149; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `// LAYOUT
	position: sticky;
	top: 0;

	// VISUAL
	background-color: $mainColor;
	border-top: 2px solid $opWhiteColor;

	// EFFECTS
	transform: none !important;
	will-change: auto !important;

	// SIZE
	@include adaptiveValue('padding-top', 24, 20);

	&:not(:last-child)`.

- // SIZE
		@include adaptiveValue('padding-bottom', 48, 35);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-ab0151896eb6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
