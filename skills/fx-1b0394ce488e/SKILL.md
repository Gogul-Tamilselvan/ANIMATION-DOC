---
name: fx-1b0394ce488e
description: "Recreate Workflow node drag and wire rerouting from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Workflow node drag and wire rerouting

Use the [implementation guide](../../documentation/fx-1b0394ce488e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/workflow.js) around lines 168–233; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. Target: `.workflow`.

- Fine-pointer drag begins after5px threshold, clamps node center inside canvas by half dimensions, updates percentage--x/--y and redraws SVG; click tests flow, reset restores home coordinates.

Keep the original JavaScript / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-1b0394ce488e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
