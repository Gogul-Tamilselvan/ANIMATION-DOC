---
name: fx-daaa8f6a0ab9
description: "Recreate Keyframes: fibre drift from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: fibre drift

Use the [implementation guide](../../documentation/fx-daaa8f6a0ab9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/app/globals.css) around lines 757–767; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.paper-fibre`.

- transform: translate3d(0, 0, 0)
- transform: translate3d(-1.1%, 0.9%, 0)
- transform: translate3d(0, 0, 0)
- Exact keyframe stops: 0% {
    transform: translate3d(0, 0, 0);
  }
  50% {
    transform: translate3d(-1.1%, 0.9%, 0);
  }
  100% {
    transform: translate3d(0, 0, 0);
  }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-daaa8f6a0ab9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
