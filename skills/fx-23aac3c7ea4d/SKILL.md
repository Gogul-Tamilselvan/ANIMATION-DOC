---
name: fx-23aac3c7ea4d
description: "Recreate Standalone reference — conversation-in keyframes from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Standalone reference — conversation-in keyframes

Use the [implementation guide](../../documentation/fx-23aac3c7ea4d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/reference/Steps-AI-Standalone.html) around lines 20–20; the excerpt alone may depend on its surrounding state.

Trigger: Original state/viewport/animation timing. 

- @keyframes conversation-in{from{opacity:0;transform:translateY(24px) rotate(-4deg)}to{opacity:1;transform:translateY(0) rotate(-2deg)}}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/reference-motion-variants/fx-23aac3c7ea4d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
