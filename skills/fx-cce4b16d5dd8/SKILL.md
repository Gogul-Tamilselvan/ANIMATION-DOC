---
name: fx-cce4b16d5dd8
description: "Recreate Standalone reference — review-appear keyframes from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Standalone reference — review-appear keyframes

Use the [implementation guide](../../documentation/fx-cce4b16d5dd8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/reference/Steps-AI-Standalone.html) around lines 57–57; the excerpt alone may depend on its surrounding state.

Trigger: Original state/viewport/animation timing. 

- @keyframes review-appear{from{opacity:.5;transform:translateY(6px)}to{opacity:1;transform:none}}

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/reference-motion-variants/fx-cce4b16d5dd8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
