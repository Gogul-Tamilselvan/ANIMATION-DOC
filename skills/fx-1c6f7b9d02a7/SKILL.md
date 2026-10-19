---
name: fx-1c6f7b9d02a7
description: "Recreate Life-Support Core camera inspection from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Life-Support Core camera inspection

Use the [implementation guide](../../documentation/fx-1c6f7b9d02a7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/film/product-section.tsx) around lines 66–79; the excerpt alone may depend on its surrounding state.

Trigger: Product inspection scroll beat. 

- focus: { x: 0.5, y: 0.38, scale: 2.0 },

Keep the original GSAP / ScrollTrigger implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-1c6f7b9d02a7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
