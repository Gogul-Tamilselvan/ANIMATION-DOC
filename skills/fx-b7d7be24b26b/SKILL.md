---
name: fx-b7d7be24b26b
description: "Recreate .flash interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .flash interaction

Use the [implementation guide](../../documentation/fx-b7d7be24b26b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 1820–1837; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.flash`.

- .flash { position: fixed;
  inset: 0;
  z-index: 90;
  background: #040202;
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.24s ease; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-b7d7be24b26b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
