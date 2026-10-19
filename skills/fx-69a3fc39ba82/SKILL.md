---
name: fx-69a3fc39ba82
description: "Recreate #light fire::before animation from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# #light fire::before animation

Use the [implementation guide](../../documentation/fx-69a3fc39ba82.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/stage.css) around lines 54–65; the excerpt alone may depend on its surrounding state.

Trigger: Continuous / element mounted. Target: `#light-fire::before`.

- radial-gradient(78% 62% at 50% 104%,
- radial-gradient(34% 26% at 50% 106%,
- animation: fire-breathe 4.6s ease-in-out infinite;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-69a3fc39ba82/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
