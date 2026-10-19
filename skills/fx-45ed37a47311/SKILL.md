---
name: fx-45ed37a47311
description: "Recreate Keyframes: bec breathe from Ghost-Rider--main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: bec breathe

Use the [implementation guide](../../documentation/fx-45ed37a47311.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Ghost-Rider--main/styles/main.css) around lines 689–692; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.bk-stage.is-awaiting::after, #bec-glow, .bec-media.is-empty::before, .gc-media.is-placeholder::after, .film-atmos, .film-media.is-placeholder::after, .ff-atmos, .vc-col.is-live .ff-media.is-placeholder::after`.

- opacity: 0.7
- opacity: 1
- Exact keyframe stops: 0%, 100% { opacity: 0.7; }
  50%      { opacity: 1; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-45ed37a47311/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
