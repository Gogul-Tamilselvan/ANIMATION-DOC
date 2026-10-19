---
name: fx-eb12325f36d3
description: "Recreate Keyframes: flap R from a-small-idea-main using the preserved source implementation. Use when this exact effect is requested."
---

# Keyframes: flap R

Use the [implementation guide](../../documentation/fx-eb12325f36d3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/a-small-idea-main/invitation.html) around lines 227–227; the excerpt alone may depend on its surrounding state.

Trigger: CSS animation applied by the listed source selector(s). Target: `.bf.is-flying .bf__w--r, .bf.is-startled .bf__w--r`.

- transform: rotateY(-6deg)
- transform: rotateY(-74deg)
- Exact keyframe stops: from { transform: rotateY(-6deg); } to { transform: rotateY(-74deg); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-eb12325f36d3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
