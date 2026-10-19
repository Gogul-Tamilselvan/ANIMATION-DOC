---
name: fx-fe9a9813b7b8
description: "Recreate .social transition from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# .social transition

Use the [implementation guide](../../documentation/fx-fe9a9813b7b8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Connect/Connect.module.css) around lines 146–164; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.social`.

- backdrop-filter: blur(10px)
- backdrop-filter: blur(10px)
- transition: color 0.3s ease, border-color 0.3s ease

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-fe9a9813b7b8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
