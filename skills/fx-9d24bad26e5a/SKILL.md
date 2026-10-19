---
name: fx-9d24bad26e5a
description: "Recreate float d keyframes from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# float d keyframes

Use the [implementation guide](../../documentation/fx-9d24bad26e5a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/index.css) around lines 151–164; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `@keyframes float-d`.

- transform: translate3d(0, 0, 0) rotate(0deg);
- transform: translate3d(4px, 5px, 0) rotate(0.28deg);
- transform: translate3d(-2px, -7px, 0) rotate(-0.34deg);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-9d24bad26e5a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
