---
name: fx-df1cb14afcd2
description: "Recreate Keyframes: hint Ping from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: hint Ping

Use the [implementation guide](../../documentation/fx-df1cb14afcd2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 152–152; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.hint::before`.

- Exact keyframe stops: 0% { box-shadow: 0 0 0 0 rgba(242, 237, 229, .55); } 70%, 100% { box-shadow: 0 0 0 11px rgba(242, 237, 229, 0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-df1cb14afcd2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
