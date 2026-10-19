---
name: fx-1cf36f1f777a
description: "Recreate .carousel arrow visual treatment from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# .carousel arrow visual treatment

Use the [implementation guide](../../documentation/fx-1cf36f1f777a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/globals.css) around lines 271–272; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.carousel-arrow`.

- box-shadow:0 6px 18px -10px #3c292366

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-1cf36f1f777a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
