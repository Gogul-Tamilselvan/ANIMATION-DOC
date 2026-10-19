---
name: fx-4fffb59b0534
description: "Recreate .face visual treatment from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# .face visual treatment

Use the [implementation guide](../../documentation/fx-4fffb59b0534.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Stack/DesignStack.module.css) around lines 226–235; the excerpt alone may depend on its surrounding state.

Trigger: Static source visual treatment (no animation implied). Target: `.face`.

- @media (max-width: 1000px)
- backdrop-filter: none
- backdrop-filter: none

Keep the original CSS implementation and its layering. Preserve source viewport conditions ["@media (max-width: 1000px)"]. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-4fffb59b0534/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
