---
name: fx-7620b1805875
description: "Recreate opacity: 0; transform: translate Y(24px); transition: opacity 0.45s ease, transform 0.45s cubic bezier(0.22, 1, 0.36, 1); [data an visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# opacity: 0; transform: translate Y(24px); transition: opacity 0.45s ease, transform 0.45s cubic bezier(0.22, 1, 0.36, 1); [data an visual treatment

Use the [implementation guide](../../documentation/fx-7620b1805875.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/header/header.scss) around lines 111–119; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `opacity: 0;
		transform: translateY(24px);
		transition: opacity 0.45s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);

		[data-anim-menu-open] &`.

- opacity: 1;
- transform: translateY(0);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/navigation-overlays/fx-7620b1805875/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
