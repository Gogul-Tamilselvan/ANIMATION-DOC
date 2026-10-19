---
name: fx-5a2cc80ac27c
description: "Recreate Procedural denim cloth drape from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Procedural denim cloth drape

Use the [implementation guide](../../documentation/fx-5a2cc80ac27c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/ornaments.js) around lines 21–81; the excerpt alone may depend on its surrounding state.

Trigger: Shared motion frame / scene progress. Target: `.world-intro`.

- Canvas strip/pleat renderer samples generated denim twill, layered folds/light and frayed edges; scroll and clock modulate cloth geometry.

Keep the original Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-5a2cc80ac27c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
