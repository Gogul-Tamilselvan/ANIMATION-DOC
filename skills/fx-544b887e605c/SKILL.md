---
name: fx-544b887e605c
description: "Recreate Keyframes: amb from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: amb

Use the [implementation guide](../../documentation/fx-544b887e605c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 154–154; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.scene__amb`.

- transform: scale(1.02) translate3d(-1.2%, .6%, 0)
- transform: scale(1.1) translate3d(1.2%, -.8%, 0)
- Exact keyframe stops: from { transform: scale(1.02) translate3d(-1.2%, .6%, 0); } to { transform: scale(1.1) translate3d(1.2%, -.8%, 0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-544b887e605c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
