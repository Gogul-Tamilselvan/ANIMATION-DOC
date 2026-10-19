---
name: fx-b32f634492f2
description: "Recreate Staged room ignition and card pop from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Staged room ignition and card pop

Use the [implementation guide](../../documentation/fx-b32f634492f2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene4/timeline4.js) around lines 1–75; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Plate awakens at ember level, overhead ring flickers through two dropouts, floor circle ignites with travelling spark, depth-sorted cards pop, figure rises and corner captions type.
- const T = {

Keep the original Three.js / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-b32f634492f2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
