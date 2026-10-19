---
name: fx-c3bcc55df9bc
description: "Recreate position: fixed; width: 10px; height: 10px; top: 0; left: 0; &::after visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# position: fixed; width: 10px; height: 10px; top: 0; left: 0; &::after visual treatment

Use the [implementation guide](../../documentation/fx-c3bcc55df9bc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/cursor/cursor.scss) around lines 37–53; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `position: fixed;
		width: 10px;
		height: 10px;
		top: 0;
		left: 0;
		&::after`.

- transition: all 0.5s ease 0s;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-c3bcc55df9bc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: No standalone source HTML fragment or authored consuming markup is available for this module. Primary-page usage, when present, remains separate.
