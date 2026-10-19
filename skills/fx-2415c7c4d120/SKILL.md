---
name: fx-2415c7c4d120
description: "Recreate Keyframes: cue from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: cue

Use the [implementation guide](../../documentation/fx-2415c7c4d120.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Hero/Hero.module.css) around lines 348–358; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.cueArrow`.

- transform: translateY(0)
- opacity: 1
- transform: translateY(6px)
- opacity: 0.35
- Exact keyframe stops: 0%,
  100% {
    transform: translateY(0);
    opacity: 1;
  }
  55% {
    transform: translateY(6px);
    opacity: 0.35;
  }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-2415c7c4d120/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
