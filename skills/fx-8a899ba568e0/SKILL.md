---
name: fx-8a899ba568e0
description: "Recreate .pf plan field visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pf plan field visual treatment

Use the [implementation guide](../../documentation/fx-8a899ba568e0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/platform.css) around lines 397–398; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.pf-plan-field`.

- transition:border-color .25s,box-shadow .25s

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-8a899ba568e0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
