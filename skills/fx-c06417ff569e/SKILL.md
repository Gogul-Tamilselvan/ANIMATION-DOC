---
name: fx-c06417ff569e
description: "Recreate .dany moment title animation from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .dany moment title animation

Use the [implementation guide](../../documentation/fx-c06417ff569e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/dany.css) around lines 137–155; the excerpt alone may depend on its surrounding state.

Trigger: Continuous / element mounted. Target: `.dany-moment-title`.

- background: linear-gradient(110deg,
- -webkit-background-clip: text;
- background-clip: text;
- filter: drop-shadow(0 0 22px rgba(232, 164, 77, 0.38)) drop-shadow(0 2px 22px rgba(8, 4, 2, 0.9));
- animation: gold-shine 7s ease-in-out infinite;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-c06417ff569e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
