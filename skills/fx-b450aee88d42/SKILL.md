---
name: fx-b450aee88d42
description: "Recreate .film grade visual treatment from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# .film grade visual treatment

Use the [implementation guide](../../documentation/fx-b450aee88d42.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/css/style.css) around lines 152–159; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.film__grade`.

- radial-gradient(120% 95% at 50% 50%, transparent 52%, rgba(18, 0, 4, .62) 100%),
- linear-gradient(180deg, rgba(18, 0, 4, .5) 0%, transparent 24%, transparent 74%, rgba(18, 0, 4, .55) 100%);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-b450aee88d42/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
