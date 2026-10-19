---
name: fx-ea32e1b25d7a
description: "Recreate .c item:hover svg interaction from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .c item:hover svg interaction

Use the [implementation guide](../../documentation/fx-ea32e1b25d7a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 1727–1728; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.c-item:hover svg`.

- filter: drop-shadow(0 0 16px rgba(228, 188, 110, 0.6));
- transform: translateY(-3px);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-ea32e1b25d7a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
