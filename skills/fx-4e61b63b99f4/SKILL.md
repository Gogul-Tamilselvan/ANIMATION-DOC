---
name: fx-4e61b63b99f4
description: "Recreate .poster paper visual treatment from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# .poster paper visual treatment

Use the [implementation guide](../../documentation/fx-4e61b63b99f4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/css/style.css) around lines 355–368; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.poster__paper`.

- radial-gradient(140% 110% at 50% 38%, transparent 58%, rgba(112, 72, 22, .32) 100%),
- linear-gradient(180deg, #f3e9d0, #e8d6b0);
- box-shadow: 0 38px 60px -34px rgba(46, 22, 0, .55), 0 2px 4px rgba(0, 0, 0, .08);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-4e61b63b99f4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
