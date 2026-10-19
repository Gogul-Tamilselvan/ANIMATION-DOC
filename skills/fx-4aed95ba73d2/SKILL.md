---
name: fx-4aed95ba73d2
description: "Recreate .intro::after animation from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .intro::after animation

Use the [implementation guide](../../documentation/fx-4aed95ba73d2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/experience.css) around lines 7–8; the excerpt alone may depend on its surrounding state.

Trigger: Continuous / element mounted. Target: `.intro::after`.

- opacity:.12;
- mix-blend-mode:multiply;
- animation:grain 1.2s steps(6) infinite

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-4aed95ba73d2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
