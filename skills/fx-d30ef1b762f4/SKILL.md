---
name: fx-d30ef1b762f4
description: "Recreate Cinematic opening and delayed title ignition from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# Cinematic opening and delayed title ignition

Use the [implementation guide](../../documentation/fx-d30ef1b762f4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/js/hero.js) around lines 425–485; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / pointer / video playback. 

- Video readiness gates opening; timed is-settled, is-lit and title-settle states reveal title/caption/header/rails/footer in sequence.

Keep the original JavaScript / CSS / HTML video implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-d30ef1b762f4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
