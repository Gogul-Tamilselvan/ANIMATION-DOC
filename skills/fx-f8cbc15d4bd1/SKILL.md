---
name: fx-f8cbc15d4bd1
description: "Recreate Keyframes: gjn sweep move from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjn sweep move

Use the [implementation guide](../../documentation/fx-f8cbc15d4bd1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/necklace.css) around lines 154–157; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gjn__neck.do-sweep .gjn__sweep i`.

- transform: translate3d(26%, 0, 0)
- transform: translate3d(-26%, 0, 0)
- Exact keyframe stops: from { transform: translate3d(26%, 0, 0); }
  to   { transform: translate3d(-26%, 0, 0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-f8cbc15d4bd1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
