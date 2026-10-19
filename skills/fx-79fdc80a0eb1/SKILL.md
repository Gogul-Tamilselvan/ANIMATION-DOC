---
name: fx-79fdc80a0eb1
description: "Recreate .ending__links a[data-pending]:hover::after interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ending__links a[data-pending]:hover::after interaction

Use the [implementation guide](../../documentation/fx-79fdc80a0eb1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 741–742; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.ending__links a[data-pending]:hover::after`.

- .ending__links a[data-pending]:hover::after { transform: scaleX(0); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-79fdc80a0eb1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
