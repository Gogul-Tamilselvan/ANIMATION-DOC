---
name: fx-b1dcec35e7b1
description: "Recreate Keyframes: gjn sweep fade from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjn sweep fade

Use the [implementation guide](../../documentation/fx-b1dcec35e7b1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/necklace.css) around lines 159–164; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gjn__neck.do-sweep .gjn__sweep`.

- opacity: 0
- opacity: 1
- opacity: 1
- opacity: 0
- Exact keyframe stops: 0%   { opacity: 0; }
  15%  { opacity: 1; }
  80%  { opacity: 1; }
  100% { opacity: 0; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-b1dcec35e7b1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
