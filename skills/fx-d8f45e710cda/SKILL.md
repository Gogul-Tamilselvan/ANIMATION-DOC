---
name: fx-d8f45e710cda
description: "Recreate grain shift keyframes from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# grain shift keyframes

Use the [implementation guide](../../documentation/fx-d8f45e710cda.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/stage.css) around lines 114–120; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `@keyframes grain-shift`.

- 0% { transform: translate3d(0, 0, 0);
- 33% { transform: translate3d(24px, -18px, 0);
- 66% { transform: translate3d(-20px, 14px, 0);
- 100% { transform: translate3d(0, 0, 0);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-d8f45e710cda/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
