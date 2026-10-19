---
name: fx-5cb6a5d337eb
description: "Recreate .gjv card map:hover .gjv map, .gjv card map:focus within .gjv map state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjv card map:hover .gjv map, .gjv card map:focus within .gjv map state interaction

Use the [implementation guide](../../documentation/fx-5cb6a5d337eb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/store.css) around lines 250–253; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gjv__card--map:hover .gjv__map, .gjv__card--map:focus-within .gjv__map`.



Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-5cb6a5d337eb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
