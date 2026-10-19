---
name: fx-1143886271d1
description: "Recreate Keyframes: gji burst from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gji burst

Use the [implementation guide](../../documentation/fx-1143886271d1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/intro.css) around lines 133–137; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gji.play .gji__burst`.

- opacity: 0
- transform: scale(0.55)
- opacity: 1
- transform: scale(1.08)
- opacity: 0
- transform: scale(1.5)
- Exact keyframe stops: 0% { opacity: 0; transform: scale(0.55); }
  45% { opacity: 1; transform: scale(1.08); }
  100% { opacity: 0; transform: scale(1.5); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-1143886271d1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
