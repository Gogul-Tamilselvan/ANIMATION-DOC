---
name: fx-cef4e7d6b608
description: "Recreate .js .gjo [data rv], .js .gjo .gjo chip, .js .gjo .gjo banner img img, .js .gjo .gjo d media img transition from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .js .gjo [data rv], .js .gjo .gjo chip, .js .gjo .gjo banner img img, .js .gjo .gjo d media img transition

Use the [implementation guide](../../documentation/fx-cef4e7d6b608.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/offer.css) around lines 538–541; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.js .gjo [data-rv],
  .js .gjo .gjo__chip,
  .js .gjo .gjo__banner-img img,
  .js .gjo .gjo__d-media img`.

- @media (prefers-reduced-motion: reduce)
- transition: opacity 0.6s ease !important
- transform: none !important
- animation: none !important

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (prefers-reduced-motion: reduce)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-cef4e7d6b608/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
