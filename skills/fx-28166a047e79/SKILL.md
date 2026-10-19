---
name: fx-28166a047e79
description: "Recreate .is static .prologue film, .is static .opener film, .is static .epilogue film visual treatment from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# .is static .prologue film, .is static .opener film, .is static .epilogue film visual treatment

Use the [implementation guide](../../documentation/fx-28166a047e79.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/css/style.css) around lines 847–848; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.is-static .prologue__film, .is-static .opener__film, .is-static .epilogue__film`.

- clip-path: none;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-28166a047e79/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
