---
name: fx-cbff5abe44bf
description: "Recreate Keyframes: gjn breathe from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjn breathe

Use the [implementation guide](../../documentation/fx-cbff5abe44bf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/necklace.css) around lines 104–107; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gjn.is-settled .gjn__neck-breathe`.

- transform: scale(1)
- transform: scale(1.008) translateY(-0.35%)
- Exact keyframe stops: 0%, 100% { transform: scale(1); }
  50%      { transform: scale(1.008) translateY(-0.35%); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-cbff5abe44bf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
