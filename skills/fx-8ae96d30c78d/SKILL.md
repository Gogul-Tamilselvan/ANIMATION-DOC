---
name: fx-8ae96d30c78d
description: "Recreate .js .gjo [data section]:not(.is in) .gjo orn::before, .js .gjo [data section]:not(.is in) .gjo orn::after state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .js .gjo [data section]:not(.is in) .gjo orn::before, .js .gjo [data section]:not(.is in) .gjo orn::after state interaction

Use the [implementation guide](../../documentation/fx-8ae96d30c78d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/offer.css) around lines 123–124; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.js .gjo [data-section]:not(.is-in) .gjo__orn::before,
.js .gjo [data-section]:not(.is-in) .gjo__orn::after`.

- transform: scaleX(0)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-8ae96d30c78d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
