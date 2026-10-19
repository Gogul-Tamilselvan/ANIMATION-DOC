---
name: fx-ea251bdbabb1
description: "Recreate .dany finale name animation from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .dany finale name animation

Use the [implementation guide](../../documentation/fx-ea251bdbabb1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/dany.css) around lines 187–206; the excerpt alone may depend on its surrounding state.

Trigger: Continuous / element mounted. Target: `.dany-finale-name`.

- text-transform: uppercase;
- background: linear-gradient(110deg,
- -webkit-background-clip: text;
- background-clip: text;
- filter: drop-shadow(0 0 44px rgba(232, 164, 77, 0.3));
- animation: gold-shine 9s ease-in-out infinite;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-ea251bdbabb1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
