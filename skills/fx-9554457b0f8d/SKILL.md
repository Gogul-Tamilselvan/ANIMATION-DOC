---
name: fx-9554457b0f8d
description: "Recreate .prologue film visual treatment from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# .prologue film visual treatment

Use the [implementation guide](../../documentation/fx-9554457b0f8d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/css/style.css) around lines 216–217; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.prologue__film`.

- clip-path: circle(0px at 50% 50%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/shapes-svg/fx-9554457b0f8d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
