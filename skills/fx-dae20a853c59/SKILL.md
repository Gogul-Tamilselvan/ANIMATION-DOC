---
name: fx-dae20a853c59
description: "Recreate .w bg scrim visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .w bg scrim visual treatment

Use the [implementation guide](../../documentation/fx-dae20a853c59.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 1283–1289; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.w-bg-scrim`.

- linear-gradient(180deg, rgba(12, 20, 12, 0.68) 0%, rgba(12, 20, 12, 0.22) 26%, rgba(12, 20, 12, 0.10) 52%, rgba(10, 17, 10, 0.42) 100%),
- radial-gradient(58% 42% at 50% 16%, rgba(8, 14, 9, 0.42), transparent 70%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-dae20a853c59/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
