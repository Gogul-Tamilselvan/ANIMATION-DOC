---
name: fx-bc90761b445b
description: "Recreate .reactive control:hover state interaction from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# .reactive control:hover state interaction

Use the [implementation guide](../../documentation/fx-bc90761b445b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 141–141; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.reactive-control:hover`.

- transform:translate(var(--magnet-x,0px),var(--magnet-y,0px))

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-bc90761b445b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
