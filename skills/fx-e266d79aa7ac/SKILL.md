---
name: fx-e266d79aa7ac
description: "Recreate Keyframes: gjr sheen move from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjr sheen move

Use the [implementation guide](../../documentation/fx-e266d79aa7ac.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/rings.css) around lines 785–788; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gjr__sheen.is-past i`.

- transform: translateX(0) skewX(-14deg)
- transform: translateX(440%) skewX(-14deg)
- Exact keyframe stops: from { transform: translateX(0) skewX(-14deg); }
  to   { transform: translateX(440%) skewX(-14deg); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e266d79aa7ac/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
