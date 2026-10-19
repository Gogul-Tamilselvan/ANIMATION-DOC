---
name: fx-5ebe14e6d9b6
description: "Recreate .story pimg::after visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .story pimg::after visual treatment

Use the [implementation guide](../../documentation/fx-5ebe14e6d9b6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/story.css) around lines 301–307; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.story__pimg::after`.

- background:linear-gradient(200deg, rgba(200,14,20,.8) 0%, rgba(110,6,12,.55) 48%, rgba(20,1,2,.7) 100%);
- mix-blend-mode:screen;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-5ebe14e6d9b6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
