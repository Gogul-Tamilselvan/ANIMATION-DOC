---
name: fx-9a3a41851abb
description: "Recreate .img-reveal interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .img-reveal interaction

Use the [implementation guide](../../documentation/fx-9a3a41851abb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 64–65; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.img-reveal`.

- .img-reveal { clip-path:inset(100% 0 0 0);transition:clip-path 1.6s var(--curtain) var(--d,0s) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-9a3a41851abb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
