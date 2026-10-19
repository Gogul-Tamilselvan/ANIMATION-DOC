---
name: fx-86574026b6f4
description: "Recreate .motion-ready .industry-visualimg interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .motion-ready .industry-visual>img interaction

Use the [implementation guide](../../documentation/fx-86574026b6f4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.css) around lines 11–11; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.motion-ready .industry-visual>img`.

- .motion-ready .industry-visual>img { transform:scale(1.09);transition:transform 1.6s var(--ease) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-86574026b6f4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
