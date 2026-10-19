---
name: fx-93e1919c580c
description: "Recreate .no Ui target visual treatment from Minimalistic-main using the preserved source implementation. Use when this exact effect is requested."
---

# .no Ui target visual treatment

Use the [implementation guide](../../documentation/fx-93e1919c580c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Minimalistic-main/src/components/forms/range/range.scss) around lines 103–112; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.noUi-target`.

- box-shadow: inset 0 1px 1px #f0f0f0, 0 3px 6px -5px #bbb;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-93e1919c580c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
