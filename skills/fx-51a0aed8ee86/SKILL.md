---
name: fx-51a0aed8ee86
description: "Recreate .search Layer[aria hidden='false'] transition from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# .search Layer[aria hidden='false'] transition

Use the [implementation guide](../../documentation/fx-51a0aed8ee86.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/components/layout/Header.module.css) around lines 298–302; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.searchLayer[aria-hidden='false']`.

- opacity: 1
- transition: opacity 0.35s ease, visibility 0s

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-51a0aed8ee86/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
