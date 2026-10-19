---
name: fx-fb83bd73107c
description: "Recreate .bsp[data placeholder][data grade=\"crimson\"] .bsp wash visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .bsp[data placeholder][data grade="crimson"] .bsp wash visual treatment

Use the [implementation guide](../../documentation/fx-fb83bd73107c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/behind.css) around lines 201–205; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.bsp[data-placeholder][data-grade="crimson"] .bsp__wash`.

- background:linear-gradient(140deg, rgba(190,8,18,.62) 0%, rgba(96,4,10,.5) 50%, rgba(18,1,3,.55) 100%);
- mix-blend-mode:screen;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-fb83bd73107c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
