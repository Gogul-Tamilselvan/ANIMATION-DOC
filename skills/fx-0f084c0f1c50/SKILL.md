---
name: fx-0f084c0f1c50
description: "Recreate Keyframes: ray Drift from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: ray Drift

Use the [implementation guide](../../documentation/fx-0f084c0f1c50.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/app/globals.css) around lines 191–201; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.atmo-rays, .batmo-rays, .patmo-rays`.

- transform: rotate(-2.4deg) scale(1.02)
- opacity: 0.4
- transform: rotate(2.4deg) scale(1.06)
- opacity: 0.7
- Exact keyframe stops: 0%,
  100% {
    transform: rotate(-2.4deg) scale(1.02);
    opacity: 0.4;
  }
  50% {
    transform: rotate(2.4deg) scale(1.06);
    opacity: 0.7;
  }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-0f084c0f1c50/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
