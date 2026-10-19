---
name: fx-e5bdbf06a7d0
description: "Recreate .swatch.is-on interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .swatch.is-on interaction

Use the [implementation guide](../../documentation/fx-e5bdbf06a7d0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/commerce.css) around lines 1187–1193; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.swatch.is-on`.

- .swatch.is-on { border-color: #581115;
  background: #FFFDF7;
  box-shadow: 0 10px 24px -12px rgba(64, 12, 8, 0.4); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-e5bdbf06a7d0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
