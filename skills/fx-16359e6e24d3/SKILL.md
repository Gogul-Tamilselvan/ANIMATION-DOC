---
name: fx-16359e6e24d3
description: "Recreate .moment-media img interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .moment-media img interaction

Use the [implementation guide](../../documentation/fx-16359e6e24d3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 607–616; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.moment-media img`.

- .moment-media img { position: absolute;
  inset: 0 -14%;
  width: 128%;
  max-width: none;
  height: 100%;
  object-fit: cover;
  transition: filter 0.6s; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-16359e6e24d3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
