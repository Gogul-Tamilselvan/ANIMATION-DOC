---
name: fx-7a6c6b0116dd
description: "Recreate .gjr rail items visual treatment from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjr rail items visual treatment

Use the [implementation guide](../../documentation/fx-7a6c6b0116dd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/rings.css) around lines 642–649; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.gjr__rail-items`.

- @media (max-width: 1023px)
- mask-image: linear-gradient(to right, transparent 0, #000 14px, #000 calc(100% - 14px), transparent 100%)
- mask-image: linear-gradient(to right, transparent 0, #000 14px, #000 calc(100% - 14px), transparent 100%)

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (max-width: 1023px)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-7a6c6b0116dd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
