---
name: fx-f2ac3805896c
description: "Recreate .sheet in animation from Project1-main using the preserved source implementation. Use when this exact effect is requested."
---

# .sheet in animation

Use the [implementation guide](../../documentation/fx-f2ac3805896c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Project1-main/src/app/globals.css) around lines 320–329; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.sheet-in`.

- animation: sheet-in 1.25s cubic-bezier(0.16, 1, 0.3, 1) both;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-f2ac3805896c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
