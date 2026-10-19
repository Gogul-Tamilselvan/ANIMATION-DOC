---
name: fx-9c0618e00475
description: "Recreate .qs datepicker .qs arrow::after visual treatment from Minimalistic-main using the preserved source implementation. Use when this exact effect is requested."
---

# .qs datepicker .qs arrow::after visual treatment

Use the [implementation guide](../../documentation/fx-9c0618e00475.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Minimalistic-main/src/components/forms/datepicker/datepicker.scss) around lines 211–221; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.qs-datepicker .qs-arrow::after`.

- transition: border 0.2s;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-9c0618e00475/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is component interaction observed · variant unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
