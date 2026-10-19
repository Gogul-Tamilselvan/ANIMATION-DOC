---
name: fx-870ec5661008
description: "Recreate Standalone reference — .journey-panels .journey-stage behavior from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Standalone reference — .journey-panels .journey-stage behavior

Use the [implementation guide](../../documentation/fx-870ec5661008.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/reference/Steps-AI-Standalone.html) around lines 33–33; the excerpt alone may depend on its surrounding state.

Trigger: Original state/viewport/animation timing. Target: `.journey-panels .journey-stage`.

- opacity:0
- transform:translateY(8px)
- transition:opacity 200ms cubic-bezier(.23,1,.32,1),transform 200ms cubic-bezier(.23,1,.32,1)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-870ec5661008/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
