---
name: fx-942a73d526f6
description: "Recreate Keyframes: gj whatsapp focus from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: gj whatsapp focus

Use the [implementation guide](../../documentation/fx-942a73d526f6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/app.css) around lines 529–532; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.gj-whatsapp:focus-visible`.

- Exact keyframe stops: 0% { box-shadow: 0 0 0 0 rgba(207, 164, 67, 0.8), 0 8px 24px rgba(126, 87, 25, 0.28); }
  100% { box-shadow: 0 0 0 12px rgba(207, 164, 67, 0), 0 8px 24px rgba(126, 87, 25, 0.28); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-942a73d526f6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
