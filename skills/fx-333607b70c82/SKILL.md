---
name: fx-333607b70c82
description: "Recreate Keyframes: grain from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: grain

Use the [implementation guide](../../documentation/fx-333607b70c82.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 122–125; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.grain`.

- transform: translate(0, 0)
- transform: translate(-3%, 2%)
- transform: translate(2%, -4%)
- transform: translate(-4%, -1%)
- transform: translate(3%, 3%)
- transform: translate(0, 0)
- Exact keyframe stops: 0% { transform: translate(0, 0); } 20% { transform: translate(-3%, 2%); } 40% { transform: translate(2%, -4%); }
  60% { transform: translate(-4%, -1%); } 80% { transform: translate(3%, 3%); } 100% { transform: translate(0, 0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-333607b70c82/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
