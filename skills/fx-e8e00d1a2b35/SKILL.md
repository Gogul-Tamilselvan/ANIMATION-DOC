---
name: fx-e8e00d1a2b35
description: "Recreate .call dialog::backdrop visual treatment from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# .call dialog::backdrop visual treatment

Use the [implementation guide](../../documentation/fx-e8e00d1a2b35.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/styles.css) around lines 356–356; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.call-dialog::backdrop`.

- backdrop-filter:blur(9px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e8e00d1a2b35/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
