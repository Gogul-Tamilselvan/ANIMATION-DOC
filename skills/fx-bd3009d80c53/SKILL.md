---
name: fx-bd3009d80c53
description: "Recreate Standalone reference — .channel-presentation-panel behavior from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Standalone reference — .channel-presentation-panel behavior

Use the [implementation guide](../../documentation/fx-bd3009d80c53.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/reference/Steps-AI-Standalone.html) around lines 66–66; the excerpt alone may depend on its surrounding state.

Trigger: Original state/viewport/animation timing. Target: `.channel-presentation-panel`.

- opacity:0
- transform:translateY(12px)
- transition:opacity 240ms ease,transform 340ms cubic-bezier(.23,1,.32,1),visibility 240ms

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-bd3009d80c53/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
