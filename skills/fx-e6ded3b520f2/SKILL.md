---
name: fx-e6ded3b520f2
description: "Recreate .b c4 .b veil visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .b c4 .b veil visual treatment

Use the [implementation guide](../../documentation/fx-e6ded3b520f2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 1592–1593; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.b-c4 .b-veil`.

- background: linear-gradient(104deg, rgba(10,16,10,.86) 0%, rgba(10,16,10,.55) 24%, rgba(10,16,10,0) 54%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e6ded3b520f2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
