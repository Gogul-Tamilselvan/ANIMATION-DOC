---
name: fx-4c5d9414a88d
description: "Recreate .ab-img interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ab-img interaction

Use the [implementation guide](../../documentation/fx-4c5d9414a88d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 1401–1414; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ab-img`.

- .ab-img { position: absolute;
  left: 0;
  right: 0;
  top: 24%;
  width: 100%;
  height: 42%;
  object-fit: cover;
  object-position: 50% 22%;
  filter: grayscale(1) contrast(1.05);
  transition: transform 0.6s var(--ease-cine); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-4c5d9414a88d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
