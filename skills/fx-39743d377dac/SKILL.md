---
name: fx-39743d377dac
description: "Recreate .gjrv card featured:hover state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjrv card featured:hover state interaction

Use the [implementation guide](../../documentation/fx-39743d377dac.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/reviews.css) around lines 195–195; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gjrv__card--featured:hover`.

- transform: translateY(-8px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-39743d377dac/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
