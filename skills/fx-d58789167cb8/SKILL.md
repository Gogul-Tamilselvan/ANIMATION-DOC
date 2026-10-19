---
name: fx-d58789167cb8
description: "Recreate .cta:hover interaction from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cta:hover interaction

Use the [implementation guide](../../documentation/fx-d58789167cb8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/css/hero.css) around lines 381–387; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.cta:hover`.

- .cta:hover { background: #F8ECD6;
  transform: translateY(-2px);
  box-shadow: 0 16px 38px rgba(12, 2, 1, 0.45); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-d58789167cb8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
