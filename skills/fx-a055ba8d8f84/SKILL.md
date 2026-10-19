---
name: fx-a055ba8d8f84
description: "Recreate .gjws card:hover img, .gjws card:focus within img state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjws card:hover img, .gjws card:focus within img state interaction

Use the [implementation guide](../../documentation/fx-a055ba8d8f84.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/weight-scheme.css) around lines 122–124; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gjws__card:hover img, .gjws__card:focus-within img`.

- filter: drop-shadow(0 30px 34px rgba(90, 65, 20, 0.3)) drop-shadow(0 58px 54px rgba(60, 40, 10, 0.22))

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-a055ba8d8f84/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
