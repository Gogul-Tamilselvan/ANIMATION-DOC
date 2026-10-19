---
name: fx-560cecfb0df8
description: "Recreate Black flash chapter handoff from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# Black flash chapter handoff

Use the [implementation guide](../../documentation/fx-560cecfb0df8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/script.js) around lines 658–718; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click according to scene. Target: `.wk-space`.

- Black flash overlay masks entry/exit into selected works; callbacks run at midpoint.

Keep the original JavaScript / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-560cecfb0df8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
