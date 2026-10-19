---
name: fx-a501f1e85f57
description: "Recreate position: fixed; top: 50%; transform: translate(0, 50%); right: to Rem(40); max height: 100%; display: flex; flex direction: colum visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# position: fixed; top: 50%; transform: translate(0, 50%); right: to Rem(40); max height: 100%; display: flex; flex direction: colum visual treatment

Use the [implementation guide](../../documentation/fx-a501f1e85f57.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/fullpage/fullpage.scss) around lines 56–72; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `position: fixed;
	top: 50%;
	transform: translate(0, -50%);
	right: toRem(40);
	max-height: 100%;
	display: flex;
	flex-direction: column;
	flex-wrap: wrap;
	align-items: center;
	justify-content: center;
	z-index: 2;
	gap: toRem(10);

	@media (max-width: $pc)`.

- right: toRem(20);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-a501f1e85f57/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
