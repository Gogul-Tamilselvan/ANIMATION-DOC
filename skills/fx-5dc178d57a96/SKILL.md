---
name: fx-5dc178d57a96
description: "Recreate .ab-arrow interaction from Software-Developer-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ab-arrow interaction

Use the [implementation guide](../../documentation/fx-5dc178d57a96.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Software-Developer-main/styles.css) around lines 1468–1476; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ab-arrow`.

- .ab-arrow { position: absolute;
  right: 1.8svh;
  bottom: 1.7svh;
  opacity: 0.55;
  transition: transform 0.45s var(--ease-cine), opacity 0.35s var(--ease-soft); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-5dc178d57a96/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
