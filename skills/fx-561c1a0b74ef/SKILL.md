---
name: fx-561c1a0b74ef
description: "Recreate Keyframes: gji gold in from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gji gold in

Use the [implementation guide](../../documentation/fx-561c1a0b74ef.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/intro.css) around lines 54–54; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gji.play .gji__gold`.

- opacity: 0
- filter: brightness(0.4) saturate(0.9)
- opacity: 1
- filter: brightness(1) saturate(1)
- Exact keyframe stops: from { opacity: 0; filter: brightness(0.4) saturate(0.9); } to { opacity: 1; filter: brightness(1) saturate(1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-561c1a0b74ef/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
