---
name: fx-3a1900294261
description: "Recreate Keyframes: gji gold zoom from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gji gold zoom

Use the [implementation guide](../../documentation/fx-3a1900294261.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/intro.css) around lines 55–55; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gji.play .gji__gold`.

- transform: scale(1.55)
- transform: scale(1.1)
- Exact keyframe stops: from { transform: scale(1.55); } to { transform: scale(1.1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-3a1900294261/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
