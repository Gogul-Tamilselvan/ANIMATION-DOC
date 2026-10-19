---
name: fx-db6ae11764c0
description: "Recreate .ab-line interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ab-line interaction

Use the [implementation guide](../../documentation/fx-db6ae11764c0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 1440–1451; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ab-line`.

- .ab-line { position: absolute;
  left: 2.2svh;
  bottom: 4.6svh;
  width: 4.5svh;
  height: 2px;
  background: #d3382b;
  transform-origin: 0 50%;
  transition: transform 0.45s var(--ease-cine); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-db6ae11764c0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
