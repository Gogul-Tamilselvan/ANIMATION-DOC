---
name: fx-9e7a4883d2dc
description: "Recreate .title maskspan animation from Priya-main using the preserved source implementation. Use when this exact effect is requested."
---

# .title mask>span animation

Use the [implementation guide](../../documentation/fx-9e7a4883d2dc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Priya-main/app/globals.css) around lines 62–63; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.title-mask>span`.

- animation:title-reveal 1.05s cubic-bezier(.16,1,.3,1) both

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-9e7a4883d2dc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
