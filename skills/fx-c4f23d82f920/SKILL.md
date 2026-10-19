---
name: fx-c4f23d82f920
description: "Recreate .js .gjv [data rv], .js .gjv .gjv card photo picture transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .js .gjv [data rv], .js .gjv .gjv card photo picture transition

Use the [implementation guide](../../documentation/fx-c4f23d82f920.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/store.css) around lines 385–386; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.js .gjv [data-rv],
  .js .gjv .gjv__card--photo picture`.

- @media (prefers-reduced-motion: reduce)
- transition: opacity 0.6s ease !important
- transform: none !important

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (prefers-reduced-motion: reduce)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-c4f23d82f920/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
