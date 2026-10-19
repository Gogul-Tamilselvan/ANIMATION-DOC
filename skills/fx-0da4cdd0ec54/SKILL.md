---
name: fx-0da4cdd0ec54
description: "Recreate Keyframes: gjv Card Float from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gjv Card Float

Use the [implementation guide](../../documentation/fx-0da4cdd0ec54.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/store.css) around lines 161–164; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gjv__card--map, .gjv__card--info`.

- transform: translateY(0) rotate(var(--rot))
- transform: translateY(-12px) rotate(var(--rot))
- Exact keyframe stops: 0%, 100% { transform: translateY(0) rotate(var(--rot)); }
  50% { transform: translateY(-12px) rotate(var(--rot)); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-0da4cdd0ec54/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
