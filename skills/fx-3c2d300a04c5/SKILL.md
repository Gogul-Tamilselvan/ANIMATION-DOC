---
name: fx-3c2d300a04c5
description: "Recreate .gjv card map:hover, .gjv card map:focus within, .gjv card info:hover, .gjv card info:focus within state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjv card map:hover, .gjv card map:focus within, .gjv card info:hover, .gjv card info:focus within state interaction

Use the [implementation guide](../../documentation/fx-3c2d300a04c5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/store.css) around lines 374–377; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gjv__card--map:hover, .gjv__card--map:focus-within,
  .gjv__card--info:hover, .gjv__card--info:focus-within`.

- @media (max-width: 1023px)
- transform: translateY(-8px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (max-width: 1023px)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-3c2d300a04c5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
