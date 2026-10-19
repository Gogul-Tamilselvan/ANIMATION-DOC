---
name: fx-6d8f3d6c9d04
description: "Recreate Furnace finale fog, wordmark and figure layers from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Furnace finale fog, wordmark and figure layers

Use the [implementation guide](../../documentation/fx-6d8f3d6c9d04.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/gl/shaders6.js) around lines 1–118; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- Title plate starts blurred and ember-dim, bright words emerge through luminance-gated red fog, sharpens and breathes; matted man appears in front and additive foreground smoke drifts up over him.

Keep the original WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-6d8f3d6c9d04/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
