---
name: fx-943aeef9cb68
description: "Recreate Keyframes: gji spark from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gji spark

Use the [implementation guide](../../documentation/fx-943aeef9cb68.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/intro.css) around lines 193–197; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gji.play .gji__sparks i`.

- transform: translateY(2vmin) scale(0.6)
- opacity: 0
- opacity: 0.95
- transform: translateY(-9vmin) scale(1.1)
- opacity: 0
- Exact keyframe stops: 0% { transform: translateY(2vmin) scale(0.6); opacity: 0; }
  25% { opacity: 0.95; }
  100% { transform: translateY(-9vmin) scale(1.1); opacity: 0; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-943aeef9cb68/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
