---
name: fx-54a77b9597e9
description: "Recreate .float d animation from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# .float d animation

Use the [implementation guide](../../documentation/fx-54a77b9597e9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/index.css) around lines 174–177; the excerpt alone may depend on its surrounding state.

Trigger: Continuous / element mounted. Target: `.float-d`.

- animation: float-d var(--float-duration, 12s) ease-in-out var(--float-delay, 0s) infinite;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-54a77b9597e9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
