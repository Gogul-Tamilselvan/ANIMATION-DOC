---
name: fx-3dc845cd60b6
description: "Recreate font weight: 300; line height: 1.7; @include adaptive Value('font size', 32, 14); text transform: uppercase; text align: center; @ visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# font weight: 300; line height: 1.7; @include adaptive Value('font size', 32, 14); text transform: uppercase; text align: center; @ visual treatment

Use the [implementation guide](../../documentation/fx-3dc845cd60b6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/styles/style.scss) around lines 193–201; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `font-weight: 300;
			line-height: 1.7;
			@include adaptiveValue('font-size', 32, 14);
			text-transform: uppercase;
			text-align: center;
			@media (min-width: toEm(520))`.

- text-align: right;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-3dc845cd60b6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
