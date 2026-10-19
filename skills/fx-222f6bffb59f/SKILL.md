---
name: fx-222f6bffb59f
description: "Recreate // The incoming copy is stacked out of flow directly over the outgoing one, // so the element's height never changes and nothing r visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# // The incoming copy is stacked out of flow directly over the outgoing one, // so the element's height never changes and nothing r visual treatment

Use the [implementation guide](../../documentation/fx-222f6bffb59f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/styles/style.scss) around lines 254–264; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `// The incoming copy is stacked out of flow directly over the outgoing one,
	// so the element's height never changes and nothing reflows. It is fully
	// opaque so the label settles as an exact copy of what left.
	.block:nth-child(2)`.

- transform: translateY(100%);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-222f6bffb59f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
