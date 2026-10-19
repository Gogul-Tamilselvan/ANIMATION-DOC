---
name: fx-f4cb912141fb
description: "Recreate Smoker approach and scene integration from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Smoker approach and scene integration

Use the [implementation guide](../../documentation/fx-f4cb912141fb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/WalkSection.jsx) around lines 63–230; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. Target: `#world`.

- At .67–.90 a third figure walks from darkness down the centre. Transparent sequence rendering blends adjacent frames and loops, adds tint, halo and wet-ground reflection.
- const HALO_M = 0.15; // transparent margin around the light-wrap silhouette

Keep the original React / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-f4cb912141fb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
