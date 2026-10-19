---
name: fx-55009cc2cd8b
description: "Recreate content: \"\"; position: absolute; width: 100%; height: 100%; top: 0; left: 0; border: 3px solid #000; animation: rotate 5s infinite linear; rotate keyframes from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# content: ""; position: absolute; width: 100%; height: 100%; top: 0; left: 0; border: 3px solid #000; animation: rotate 5s infinite linear; rotate keyframes

Use the [implementation guide](../../documentation/fx-55009cc2cd8b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/effects/cursor/cursor.scss) around lines 18–34; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `content: "";
			position: absolute;
			width: 100%;
			height: 100%;
			top: 0;
			left: 0;
			border: 3px solid #000;
			animation: rotate 5s infinite linear;
			@keyframes rotate`.

- transform: rotate(0deg);
- transform: rotate(-360deg);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-55009cc2cd8b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: No standalone source HTML fragment or authored consuming markup is available for this module. Primary-page usage, when present, remains separate.
