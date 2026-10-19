---
name: fx-ddc7c0a2756d
description: "Recreate .na-card.is-hot .na-color::after interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .na-card.is-hot .na-color::after interaction

Use the [implementation guide](../../documentation/fx-ddc7c0a2756d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section2.css) around lines 355–357; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.na-card.is-hot .na-color::after`.

- .na-card.is-hot .na-color::after { transform: scaleX(0.6); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-ddc7c0a2756d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
