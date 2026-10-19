---
name: fx-6c739290d707
description: "Recreate Silhouette collection pill wipe and swash draw from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Silhouette collection pill wipe and swash draw

Use the [implementation guide](../../documentation/fx-6c739290d707.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/section4.js) around lines 103–162; the excerpt alone may depend on its surrounding state.

Trigger: Load / viewport / pointer according to module. Target: `.sc-pill`.

- Pill images wipe upward with0.12s stagger, swash stroke draws over1s, labels/nav reveal after props and intro.

Keep the original JavaScript / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-6c739290d707/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
