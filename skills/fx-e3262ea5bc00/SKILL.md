---
name: fx-e3262ea5bc00
description: "Recreate [data state] [data in], [data state] .rail rule, [data state] .secnav track, [data state] .secnav dot, [data state] .secnav list a visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# [data state] [data in], [data state] .rail rule, [data state] .secnav track, [data state] .secnav dot, [data state] .secnav list a visual treatment

Use the [implementation guide](../../documentation/fx-e3262ea5bc00.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/hero.css) around lines 479–489; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `[data-state] [data-in],
  [data-state] .rail__rule,
  [data-state] .secnav__track,
  [data-state] .secnav__dot,
  [data-state] .secnav__list a[aria-current]::after,
  [data-state] .bts__rule`.

- opacity:1 !important;
- transform:none !important;
- filter:none !important;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-e3262ea5bc00/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
