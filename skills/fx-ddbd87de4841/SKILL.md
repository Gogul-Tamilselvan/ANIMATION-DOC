---
name: fx-ddbd87de4841
description: "Recreate .dany viewport visual treatment from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# .dany viewport visual treatment

Use the [implementation guide](../../documentation/fx-ddbd87de4841.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/styles/dany.css) around lines 7–16; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.dany-viewport`.

- overflow: clip;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-ddbd87de4841/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
