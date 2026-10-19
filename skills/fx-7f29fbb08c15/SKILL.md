---
name: fx-7f29fbb08c15
description: "Recreate // Modifiers . fullpage init .slider mode &, . fullpage init .cards mode & visual treatment from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# // Modifiers . fullpage init .slider mode &, . fullpage init .cards mode & visual treatment

Use the [implementation guide](../../documentation/fx-7f29fbb08c15.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/layout/fullpage/fullpage.scss) around lines 40–46; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `// Modifiers
	.--fullpage-init .slider-mode &,
	.--fullpage-init .cards-mode &`.

- transition: transform 0.7s cubic-bezier(0.55, 0.085, 0, 0.99) 0s;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-7f29fbb08c15/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
