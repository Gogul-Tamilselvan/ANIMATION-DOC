---
name: fx-0c81ab892a62
description: "Recreate Keyframes: gje sway from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gje sway

Use the [implementation guide](../../documentation/fx-0c81ab892a62.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/earrings.css) around lines 94–97; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gje__hang`.

- Exact keyframe stops: from { rotate: calc(var(--swayr, 1.2deg) * -1); }
  to   { rotate: var(--swayr, 1.2deg); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-0c81ab892a62/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
