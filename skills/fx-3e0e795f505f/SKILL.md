---
name: fx-3e0e795f505f
description: "Recreate Keyframes: cue from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: cue

Use the [implementation guide](../../documentation/fx-3e0e795f505f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 91–94; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.cue i`.

- transform: scaleY(0)
- transform-origin: 50% 0
- transform: scaleY(1)
- transform-origin: 50% 0
- transform: scaleY(1)
- transform-origin: 50% 100%
- transform: scaleY(0)
- transform-origin: 50% 100%
- Exact keyframe stops: 0% { transform: scaleY(0); transform-origin: 50% 0; } 45% { transform: scaleY(1); transform-origin: 50% 0; }
  55% { transform: scaleY(1); transform-origin: 50% 100%; } 100% { transform: scaleY(0); transform-origin: 50% 100%; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-3e0e795f505f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
