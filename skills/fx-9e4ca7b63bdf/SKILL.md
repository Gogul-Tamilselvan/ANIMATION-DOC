---
name: fx-9e4ca7b63bdf
description: "Recreate .composition-image  img interaction from velora-code-main using the preserved source implementation. Use when this exact effect is requested."
---

# .composition-image > img interaction

Use the [implementation guide](../../documentation/fx-9e4ca7b63bdf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/velora-code-main/app/refresh.css) around lines 481–493; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.composition-image > img`.

- .composition-image > img { position: absolute;
  inset: 0;
  clip-path: inset(100% 0 0 0);
  transform: scale(1.15);
  transition:
    clip-path 1.1s cubic-bezier(0.77, 0, 0.18, 1),
    transform 2.2s cubic-bezier(0.2, 0.7, 0.2, 1);
  z-index: 0; }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9e4ca7b63bdf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
