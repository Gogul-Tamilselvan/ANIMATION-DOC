---
name: fx-c1b3665f180d
description: "Recreate Standalone reference — light-drift keyframes from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Standalone reference — light-drift keyframes

Use the [implementation guide](../../documentation/fx-c1b3665f180d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/reference/Steps-AI-Standalone.html) around lines 18–18; the excerpt alone may depend on its surrounding state.

Trigger: Original state/viewport/animation timing. 

- @keyframes light-drift{from{transform:translate(-4%,6%) scale(.94)}to{transform:translate(3%,-3%) scale(1.04)}}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/reference-motion-variants/fx-c1b3665f180d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
