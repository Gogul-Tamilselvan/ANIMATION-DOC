---
name: fx-45883a5b514d
description: "Recreate .mega sheet visual treatment from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mega sheet visual treatment

Use the [implementation guide](../../documentation/fx-45883a5b514d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 378–388; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.mega-sheet`.

- background: linear-gradient(180deg, rgba(15, 27, 18, 0.985) 0%, rgba(11, 21, 14, 0.99) 100%);
- backdrop-filter: blur(18px);
- -webkit-backdrop-filter: blur(18px);
- box-shadow: 0 30px 70px rgba(4, 10, 6, 0.5);
- transform-origin: top center;
- opacity: 0;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-45883a5b514d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target visible on alternate route · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
