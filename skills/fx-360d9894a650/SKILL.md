---
name: fx-360d9894a650
description: "Recreate .gj about panel visual treatment from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gj about panel visual treatment

Use the [implementation guide](../../documentation/fx-360d9894a650.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/about.css) around lines 547–554; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.gj-about__panel`.

- @media (max-width: 1023px)
- mask-image: linear-gradient(to bottom, transparent 0, #000 70px)
- mask-image: linear-gradient(to bottom, transparent 0, #000 70px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (max-width: 1023px)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-360d9894a650/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
