---
name: fx-48c83097b7fe
description: "Recreate Keyframes: gji word in from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gji word in

Use the [implementation guide](../../documentation/fx-48c83097b7fe.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/intro.css) around lines 266–266; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gji.play .gji__word, .gji.play .gji__since`.

- opacity: 0
- transform: translateY(1.6vmin)
- opacity: 1
- transform: none
- Exact keyframe stops: from { opacity: 0; transform: translateY(1.6vmin); } to { opacity: 1; transform: none; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-48c83097b7fe/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
