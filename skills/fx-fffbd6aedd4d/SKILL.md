---
name: fx-fffbd6aedd4d
description: "Recreate Standalone reference — .hero-scene-stage .conversation-window,.hero-scene-stage .outcome-stack behavior from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Standalone reference — .hero-scene-stage .conversation-window,.hero-scene-stage .outcome-stack behavior

Use the [implementation guide](../../documentation/fx-fffbd6aedd4d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/reference/Steps-AI-Standalone.html) around lines 26–26; the excerpt alone may depend on its surrounding state.

Trigger: Original state/viewport/animation timing. Target: `.hero-scene-stage .conversation-window,.hero-scene-stage .outcome-stack`.

- @media (max-width:700px)
- animation-name:arrive

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (max-width:700px)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-fffbd6aedd4d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
