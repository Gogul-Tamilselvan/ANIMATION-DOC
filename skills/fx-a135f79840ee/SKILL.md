---
name: fx-a135f79840ee
description: "Recreate Pointer parallax on underwater hero content from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Pointer parallax on underwater hero content

Use the [implementation guide](../../documentation/fx-a135f79840ee.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/hero/hero-section.tsx) around lines 193–240; the excerpt alone may depend on its surrounding state.

Trigger: Fine-pointer movement. 

- x: gsap.quickTo(element, "x", { duration: 1, ease: EASE.out }),
- y: gsap.quickTo(element, "y", { duration: 1, ease: EASE.out }),

Keep the original GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth-effects/fx-a135f79840ee/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
