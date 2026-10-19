---
name: fx-f001febe3d3d
description: "Recreate .look.is gone visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .look.is gone visual treatment

Use the [implementation guide](../../documentation/fx-f001febe3d3d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/looks.css) around lines 316–321; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.look.is-gone`.

- opacity:0;
- transform:perspective(1000px) translateX(46%) rotateY(-14deg) scale(.9);
- filter:brightness(.4);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-f001febe3d3d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
