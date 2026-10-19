---
name: fx-928c47ab5e27
description: "Recreate Gaze-burning skull-to-portrait reveal from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# Gaze-burning skull-to-portrait reveal

Use the [implementation guide](../../documentation/fx-928c47ab5e27.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/js/reveal.js) around lines 54–185; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#stage`.

- Hovering the figure or touch holding grows a spring-damped burn hole in registered face space; FBM border chars skull, refracts inner rim, exposes aligned portrait and emits rim sparks; gaze radius grows with dwell.

Keep the original WebGL / GLSL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-928c47ab5e27/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
