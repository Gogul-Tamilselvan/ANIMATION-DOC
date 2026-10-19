---
name: fx-c69e3113bc2a
description: "Recreate .js .gj about [data reveal] transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .js .gj about [data reveal] transition

Use the [implementation guide](../../documentation/fx-c69e3113bc2a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/about.css) around lines 592–595; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.js .gj-about [data-reveal]`.

- @media (prefers-reduced-motion: reduce)
- transform: none !important
- transition: opacity 0.6s ease

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (prefers-reduced-motion: reduce)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-c69e3113bc2a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
