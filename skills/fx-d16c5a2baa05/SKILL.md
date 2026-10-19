---
name: fx-d16c5a2baa05
description: "Recreate cta ignite keyframes from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# cta ignite keyframes

Use the [implementation guide](../../documentation/fx-d16c5a2baa05.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/portal.css) around lines 31–37; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `@keyframes cta-ignite`.

- 0% { transform: scale(1);
- box-shadow: 0 0 0 rgba(232, 164, 77, 0);
- 30% { transform: scale(0.965);
- 60% { transform: scale(1.03);
- box-shadow: 0 0 70px rgba(232, 164, 77, 0.55);
- 100% { transform: scale(1);
- box-shadow: 0 0 34px rgba(232, 164, 77, 0.3);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d16c5a2baa05/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
