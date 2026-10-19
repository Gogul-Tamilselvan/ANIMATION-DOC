---
name: fx-8f9e52c518b5
description: "Recreate Keyframes: gji sweep from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gji sweep

Use the [implementation guide](../../documentation/fx-8f9e52c518b5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/intro.css) around lines 158–163; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gji.play .gji__sweep::before, .gji.play .gji__sweep::after`.

- transform: translateX(-160%) skewX(-16deg)
- opacity: 0
- opacity: 0.85
- opacity: 0.7
- transform: translateX(760%) skewX(-16deg)
- opacity: 0
- Exact keyframe stops: 0% { transform: translateX(-160%) skewX(-16deg); opacity: 0; }
  18% { opacity: 0.85; }
  82% { opacity: 0.7; }
  100% { transform: translateX(760%) skewX(-16deg); opacity: 0; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-8f9e52c518b5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
