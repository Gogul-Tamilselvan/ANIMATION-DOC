---
name: fx-e907b788d6dc
description: "Recreate font weight: 300; text transform: uppercase; letter spacing: 0.08em; @include adaptive Value('font size', 28, 16); opacity: 0.95;  visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# font weight: 300; text transform: uppercase; letter spacing: 0.08em; @include adaptive Value('font size', 28, 16); opacity: 0.95;  visual treatment

Use the [implementation guide](../../documentation/fx-e907b788d6dc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/footer/footer.scss) around lines 37–45; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `font-weight: 300;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		@include adaptiveValue('font-size', 28, 16);
		opacity: 0.95;
		&:not(:last-child)`.

- @include adaptiveValue('margin-bottom', 15, 10);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e907b788d6dc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
