---
name: fx-76f957b6e071
description: "Recreate .nav side a:hover::after, .nav side a.is open::after interaction from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# .nav side a:hover::after, .nav side a.is open::after interaction

Use the [implementation guide](../../documentation/fx-76f957b6e071.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/css/styles.css) around lines 273–274; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.nav-side a:hover::after, .nav-side a.is-open::after`.

- transform: scaleX(1);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-76f957b6e071/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
