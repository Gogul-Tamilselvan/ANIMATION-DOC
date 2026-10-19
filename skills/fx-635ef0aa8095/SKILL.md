---
name: fx-635ef0aa8095
description: "Recreate Keyframes: intro breathe from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: intro breathe

Use the [implementation guide](../../documentation/fx-635ef0aa8095.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/intro.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.intro-blue-aura`.

- opacity:.5
- transform:scale(1.06)
- Exact keyframe stops: 50%{opacity:.5;transform:scale(1.06)}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-635ef0aa8095/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
