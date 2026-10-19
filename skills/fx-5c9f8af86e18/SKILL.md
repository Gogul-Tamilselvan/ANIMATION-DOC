---
name: fx-5c9f8af86e18
description: "Recreate .nav-link:hover interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav-link:hover interaction

Use the [implementation guide](../../documentation/fx-5c9f8af86e18.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 358–360; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.nav-link:hover`.

- .nav-link:hover { color: rgba(245, 239, 233, 0.92); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-5c9f8af86e18/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
