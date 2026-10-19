---
name: fx-29f7615f47ab
description: "Recreate .x card::after visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .x card::after visual treatment

Use the [implementation guide](../../documentation/fx-29f7615f47ab.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 1232–1235; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.x-card::after`.

- background: linear-gradient(100deg, rgba(9, 14, 10, 0.28) 0%, rgba(9, 14, 10, 0) 46%);
- opacity: 0.9;
- transition: opacity 0.6s var(--ease);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-29f7615f47ab/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
