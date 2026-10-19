---
name: fx-7cec5683a4a0
description: "Recreate .or-card.is-hot .or-frame interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .or-card.is-hot .or-frame interaction

Use the [implementation guide](../../documentation/fx-7cec5683a4a0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section3.css) around lines 268–270; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.or-card.is-hot .or-frame`.

- .or-card.is-hot .or-frame { box-shadow: 0 22px 44px -16px rgba(64, 12, 8, 0.32); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-7cec5683a4a0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
