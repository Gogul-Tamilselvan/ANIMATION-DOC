---
name: fx-71fed99dc7ee
description: "Recreate .reactive control transition from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# .reactive control transition

Use the [implementation guide](../../documentation/fx-71fed99dc7ee.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 140–140; the excerpt alone may depend on its surrounding state.

Trigger: Press / state change. Target: `.reactive-control`.

- transform:translate(var(--magnet-x,0px),var(--magnet-y,0px))
- transition:transform .55s var(--ease-out),background .35s,border-color .35s,box-shadow .35s

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-71fed99dc7ee/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
