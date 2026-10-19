---
name: fx-0704f3443d9b
description: "Recreate .image-button.img-reveal img interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .image-button.img-reveal img interaction

Use the [implementation guide](../../documentation/fx-0704f3443d9b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 68–69; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.image-button.img-reveal img`.

- .image-button.img-reveal img { scale:1.32;transition:transform 1.2s var(--ease),scale 2.2s var(--ease) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-0704f3443d9b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
