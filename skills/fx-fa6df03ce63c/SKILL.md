---
name: fx-fa6df03ce63c
description: "Recreate .nav link::after visual treatment from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav link::after visual treatment

Use the [implementation guide](../../documentation/fx-fa6df03ce63c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/app/globals.css) around lines 183–194; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.nav-link::after`.

- background: linear-gradient(90deg, #4fc3ff, rgba(79, 195, 255, 0));
- transform: scaleX(0);
- transform-origin: left;
- transition: transform 300ms ease;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-fa6df03ce63c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
