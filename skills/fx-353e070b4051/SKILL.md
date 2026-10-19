---
name: fx-353e070b4051
description: "Recreate .story paris visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .story paris visual treatment

Use the [implementation guide](../../documentation/fx-353e070b4051.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/story.css) around lines 269–288; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.story__paris`.

- radial-gradient(70% 55% at 86% 62%, rgba(190,16,22,.55) 0%, rgba(70,6,10,.25) 52%, rgba(0,0,0,0) 78%),
- linear-gradient(115deg, #160304 0%, #2a0508 46%, #3c060b 100%);
- opacity:0;
- transition:opacity .7s ease .1s;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-353e070b4051/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
