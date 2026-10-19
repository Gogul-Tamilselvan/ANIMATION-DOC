---
name: fx-387174e17c46
description: "Recreate Keyframes: gjmc sweep move from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjmc sweep move

Use the [implementation guide](../../documentation/fx-387174e17c46.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/men-chains.css) around lines 321–324; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gjmc-display__sweep.is-on i`.

- transform: translate3d(24%, 0, 0)
- transform: translate3d(-24%, 0, 0)
- Exact keyframe stops: from { transform: translate3d(24%, 0, 0); }
  to   { transform: translate3d(-24%, 0, 0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-387174e17c46/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
