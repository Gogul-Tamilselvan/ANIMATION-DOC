---
name: fx-eb0c5b7ccca2
description: "Recreate .gjv card photo:hover img, .gjv card photo:focus within img state interaction from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# .gjv card photo:hover img, .gjv card photo:focus within img state interaction

Use the [implementation guide](../../documentation/fx-eb0c5b7ccca2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/css/store.css) around lines 224–227; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.gjv__card--photo:hover img, .gjv__card--photo:focus-within img`.

- animation-play-state: paused
- transform: rotateX(10deg) rotateY(-4deg) translateY(-10px) scale(1.015)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-eb0c5b7ccca2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
