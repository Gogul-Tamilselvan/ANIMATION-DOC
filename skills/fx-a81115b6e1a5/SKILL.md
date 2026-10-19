---
name: fx-a81115b6e1a5
description: "Recreate .ch Label visual treatment from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# .ch Label visual treatment

Use the [implementation guide](../../documentation/fx-a81115b6e1a5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Journey/Journey.module.css) around lines 209–224; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.chLabel`.

- transform: uppercase
- backdrop-filter: blur(8px)
- backdrop-filter: blur(8px)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-a81115b6e1a5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is original component context available · effect unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
