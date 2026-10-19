---
name: fx-10cef9cbd27a
description: "Recreate Standalone reference — .logo-ribbons:hover .logo-track,.logo-ribbons[data-paused=true] .logo-track behavior from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Standalone reference — .logo-ribbons:hover .logo-track,.logo-ribbons[data-paused=true] .logo-track behavior

Use the [implementation guide](../../documentation/fx-10cef9cbd27a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/reference/Steps-AI-Standalone.html) around lines 89–89; the excerpt alone may depend on its surrounding state.

Trigger: Original state/viewport/animation timing. Target: `.logo-ribbons:hover .logo-track,.logo-ribbons[data-paused=true] .logo-track`.

- animation-play-state:paused

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-10cef9cbd27a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
