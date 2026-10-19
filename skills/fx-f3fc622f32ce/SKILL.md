---
name: fx-f3fc622f32ce
description: "Recreate .folio wall visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .folio wall visual treatment

Use the [implementation guide](../../documentation/fx-f3fc622f32ce.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/folio.css) around lines 49–63; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.folio__wall`.

- radial-gradient(46% 44% at 39% 46%, #0d0b0c 0%, #070607 45%, #000 76%),
- radial-gradient(30% 34% at 30% 52%, rgba(120,6,14,.16) 0%, rgba(0,0,0,0) 70%);
- transform:translate3d(var(--wall-x,0px),var(--wall-y,0px),0);
- opacity:var(--enter,0);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-f3fc622f32ce/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
