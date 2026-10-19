---
name: fx-dd963fbfc162
description: "Recreate .film grade::after visual treatment from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# .film grade::after visual treatment

Use the [implementation guide](../../documentation/fx-dd963fbfc162.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/css/style.css) around lines 159–166; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.film__grade::after`.

- background: linear-gradient(118deg, rgba(255, 92, 20, .5) 0%, transparent 34%, transparent 62%, rgba(177, 0, 31, .55) 100%);
- mix-blend-mode: color-burn;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-dd963fbfc162/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
