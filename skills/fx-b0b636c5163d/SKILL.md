---
name: fx-b0b636c5163d
description: "Recreate cursor: pointer; &::before, &::after visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# cursor: pointer; &::before, &::after visual treatment

Use the [implementation guide](../../documentation/fx-b0b636c5163d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/spollers/spollers.scss) around lines 43–56; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `cursor: pointer;

		&::before,
		&::after`.

- transition: transform 0.5s ease 0s;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-b0b636c5163d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
