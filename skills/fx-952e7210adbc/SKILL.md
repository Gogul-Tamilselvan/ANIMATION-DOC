---
name: fx-952e7210adbc
description: "Recreate Keyframes: scroll Travel from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: scroll Travel

Use the [implementation guide](../../documentation/fx-952e7210adbc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/app/globals.css) around lines 485–500; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.scroll-indicator__travel`.

- transform: translateY(-16px)
- opacity: 0
- opacity: 1
- opacity: 1
- transform: translateY(52px)
- opacity: 0
- Exact keyframe stops: 0% {
    transform: translateY(-16px);
    opacity: 0;
  }
  30% {
    opacity: 1;
  }
  70% {
    opacity: 1;
  }
  100% {
    transform: translateY(52px);
    opacity: 0;
  }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-952e7210adbc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
