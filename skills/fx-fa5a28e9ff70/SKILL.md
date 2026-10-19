---
name: fx-fa5a28e9ff70
description: "Recreate .gji.play .gji veil transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gji.play .gji veil transition

Use the [implementation guide](../../documentation/fx-fa5a28e9ff70.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/intro.css) around lines 83–83; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gji.play .gji__veil`.

- animation: gji-veil 1.62s cubic-bezier(0.4, 0, 0.3, 1) 0.14s both

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-fa5a28e9ff70/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
