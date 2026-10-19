---
name: fx-7546675ff90d
description: "Recreate transform: translate Y(25%); @media (max width: to Em(520)) visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# transform: translate Y(25%); @media (max width: to Em(520)) visual treatment

Use the [implementation guide](../../documentation/fx-7546675ff90d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/styles/style.scss) around lines 183–187; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `transform: translateY(25%);
		@media (max-width: toEm(520))`.

- text-align: center;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-7546675ff90d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
