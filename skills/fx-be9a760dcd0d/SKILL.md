---
name: fx-be9a760dcd0d
description: "Recreate .story.is lit .story scene, .story.is lit .story wall, .story.is lit .story rail, .story.is lit .story cap, .story.is lit .story p visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .story.is lit .story scene, .story.is lit .story wall, .story.is lit .story rail, .story.is lit .story cap, .story.is lit .story p visual treatment

Use the [implementation guide](../../documentation/fx-be9a760dcd0d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/story.css) around lines 130–135; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.story.is-lit .story__scene,
.story.is-lit .story__wall,
.story.is-lit .story__rail,
.story.is-lit .story__cap,
.story.is-lit .story__paris`.

- opacity:1;
- transform:none;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-be9a760dcd0d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
