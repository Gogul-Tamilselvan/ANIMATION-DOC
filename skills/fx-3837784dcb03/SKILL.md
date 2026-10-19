---
name: fx-3837784dcb03
description: "Recreate .gji.play .gji sweep::after transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gji.play .gji sweep::after transition

Use the [implementation guide](../../documentation/fx-3837784dcb03.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/intro.css) around lines 156–156; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.gji.play .gji__sweep::after`.

- animation: gji-sweep 0.6s cubic-bezier(0.4, 0, 0.4, 1) 2.02s both
- opacity: 0

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-3837784dcb03/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
