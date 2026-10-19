---
name: fx-be7732b60f9e
description: "Recreate Damped pointer atmospheric parallax from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Damped pointer atmospheric parallax

Use the [implementation guide](../../documentation/fx-be7732b60f9e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/js/hero.js) around lines 453–513; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer / video playback. 

- Pointer coordinates are interpolated by RAF to translate hero layers and lighting.

Keep the original JavaScript / CSS / HTML video implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth/fx-be7732b60f9e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
