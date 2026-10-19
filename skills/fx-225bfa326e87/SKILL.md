---
name: fx-225bfa326e87
description: "Recreate .dragon shadow img visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .dragon shadow img visual treatment

Use the [implementation guide](../../documentation/fx-225bfa326e87.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/stage.css) around lines 94–95; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.dragon-shadow img`.

- filter: brightness(0) opacity(0.9);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-225bfa326e87/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
