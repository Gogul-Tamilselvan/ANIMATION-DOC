---
name: fx-7af8b1f05c25
description: "Recreate Six-second cinematic portfolio opening from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Six-second cinematic portfolio opening

Use the [implementation guide](../../documentation/fx-7af8b1f05c25.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/script.js) around lines 148–208; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click according to scene. Target: `.portrait-img`.

- Loading/portrait/typographic hero choreography settles after6000ms and then arms pointer interactions.

Keep the original JavaScript / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-7af8b1f05c25/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
