---
name: fx-db1f4ed5d6a5
description: "Recreate .na-cta:hover interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .na-cta:hover interaction

Use the [implementation guide](../../documentation/fx-db1f4ed5d6a5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/section2.css) around lines 180–186; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.na-cta:hover`.

- .na-cta:hover { background: #6B1712;
  transform: translateY(-2px);
  box-shadow: 0 12px 26px rgba(64, 12, 8, 0.28); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-db1f4ed5d6a5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
