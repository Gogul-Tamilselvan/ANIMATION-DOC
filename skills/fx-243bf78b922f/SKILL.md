---
name: fx-243bf78b922f
description: "Recreate Keyframes: gji veil from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gji veil

Use the [implementation guide](../../documentation/fx-243bf78b922f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/intro.css) around lines 85–92; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gji.play .gji__veil`.

- transform: scale(0.06)
- opacity: 0
- opacity: 0.85
- transform: scale(0.95) translateY(0)
- opacity: 0.97
- transform: scale(2.1) translateY(0)
- opacity: 0.92
- transform: scale(1.28) translateY(14vmin)
- opacity: 0.8
- transform: scale(1.5) translateY(9vmin)
- opacity: 0
- Exact keyframe stops: 0%   { transform: scale(0.06); opacity: 0; }
  10%  { opacity: 0.85; }
  26%  { transform: scale(0.95) translateY(0); opacity: 0.97; }   /* the gold point */
  50%  { transform: scale(2.1) translateY(0); opacity: 0.92; }    /* covers emblem + text */
  76%  { transform: scale(1.28) translateY(14vmin); opacity: 0.8; } /* emblem revealed, text still lit */
  100% { transform: scale(1.5) translateY(9vmin); opacity: 0; }   /* text revealed */

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-243bf78b922f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
