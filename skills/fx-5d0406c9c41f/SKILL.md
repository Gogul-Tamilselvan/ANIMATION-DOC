---
name: fx-5d0406c9c41f
description: "Recreate [data reveal], [data reveal] img transition from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# [data reveal], [data reveal] img transition

Use the [implementation guide](../../documentation/fx-5d0406c9c41f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/styles/site.css) around lines 69–74; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `[data-reveal],
  [data-reveal] img`.

- @media (prefers-reduced-motion: reduce)
- transition: opacity 0.3s linear !important
- transform: none !important
- clip-path: none !important

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (prefers-reduced-motion: reduce)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-5d0406c9c41f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
