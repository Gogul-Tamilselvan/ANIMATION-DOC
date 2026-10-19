---
name: fx-90392846b1dc
description: "Recreate Keyframes: gjr pulse from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjr pulse

Use the [implementation guide](../../documentation/fx-90392846b1dc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/rings.css) around lines 291–294; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gjr__cue i`.

- Exact keyframe stops: 0%, 100% { box-shadow: 0 0 0 0 rgba(169, 133, 60, 0.28); }
  55%      { box-shadow: 0 0 0 8px rgba(169, 133, 60, 0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-90392846b1dc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
