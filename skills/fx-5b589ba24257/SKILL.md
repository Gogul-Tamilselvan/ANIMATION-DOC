---
name: fx-5b589ba24257
description: "Recreate Keyframes: gjbn pop from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjbn pop

Use the [implementation guide](../../documentation/fx-5b589ba24257.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/bangles.css) around lines 872–875; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.js .gjbn .gjbn__cards--s li[data-at].is-past`.

- transform: translateY(26px) scale(0.88)
- transform: none
- Exact keyframe stops: 0% { transform: translateY(26px) scale(0.88); }
  100% { transform: none; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-5b589ba24257/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
