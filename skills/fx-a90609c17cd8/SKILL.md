---
name: fx-a90609c17cd8
description: "Recreate position: absolute; width: 50%; height: 2px; background color: $secondary Color; border radius: 2px; transition: transform 0.5s, b visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# position: absolute; width: 50%; height: 2px; background color: $secondary Color; border radius: 2px; transition: transform 0.5s, b visual treatment

Use the [implementation guide](../../documentation/fx-a90609c17cd8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/header/header.scss) around lines 214–225; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `position: absolute;
		width: 50%;
		height: 2px;
		background-color: $secondaryColor;
		border-radius: 2px;
		transition: transform 0.5s, background-color 0.5s;
		display: block;

		&:first-child`.

- transform: translateY(-5px);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-a90609c17cd8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
