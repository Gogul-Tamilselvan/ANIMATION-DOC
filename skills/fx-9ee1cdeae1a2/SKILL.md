---
name: fx-9ee1cdeae1a2
description: "Recreate .no Ui horizontal .no Ui tooltip visual treatment from Minimalistic-main using the preserved source implementation. Use when this exact effect is requested."
---

# .no Ui horizontal .no Ui tooltip visual treatment

Use the [implementation guide](../../documentation/fx-9ee1cdeae1a2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Minimalistic-main/src/components/forms/range/range.scss) around lines 273–278; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.noUi-horizontal .noUi-tooltip`.

- transform: translate(-50%, 0);

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-9ee1cdeae1a2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
