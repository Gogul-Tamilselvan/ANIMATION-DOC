---
name: fx-af947fde2e47
description: "Recreate .hs sticky visual treatment from hidden-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hs sticky visual treatment

Use the [implementation guide](../../documentation/fx-af947fde2e47.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/hidden-main/story.css) around lines 44–47; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.hs-sticky`.

- position:sticky;
top:0;
height:100vh;
height:100svh;
overflow:hidden

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-af947fde2e47/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
