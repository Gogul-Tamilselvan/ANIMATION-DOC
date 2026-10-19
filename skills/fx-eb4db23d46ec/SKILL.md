---
name: fx-eb4db23d46ec
description: "Recreate Keyframes: pulse from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: pulse

Use the [implementation guide](../../documentation/fx-eb4db23d46ec.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/styles/main.css) around lines 266–269; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.hint-ring::after`.

- transform: scale(0.5)
- opacity: 1
- transform: scale(2.1)
- opacity: 0
- Exact keyframe stops: 0%   { transform: scale(0.5); opacity: 1; }
  70%, 100% { transform: scale(2.1); opacity: 0; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-eb4db23d46ec/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
