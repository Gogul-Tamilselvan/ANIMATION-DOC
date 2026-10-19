---
name: fx-f1203b605a5f
description: "Recreate .stay card media:after visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .stay card media:after visual treatment

Use the [implementation guide](../../documentation/fx-f1203b605a5f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/styles.css) around lines 7–7; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.stay-card-media:after`.

- box-shadow:inset 0 -130px 100px -100px #1a1010b0;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-f1203b605a5f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
