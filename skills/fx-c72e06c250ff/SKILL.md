---
name: fx-c72e06c250ff
description: "Recreate .editorial portrait:hover .bride halo .halo state interaction from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .editorial portrait:hover .bride halo .halo state interaction

Use the [implementation guide](../../documentation/fx-c72e06c250ff.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/live.css) around lines 61–61; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.editorial-portrait:hover .bride-halo .halo`.

- opacity:.9

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-c72e06c250ff/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
