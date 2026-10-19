---
name: fx-c82e89d3fa5e
description: "Recreate .anim preloader visual treatment from Minimalistic-main using the preserved source implementation. Use when this exact effect is requested."
---

# .anim preloader visual treatment

Use the [implementation guide](../../documentation/fx-c82e89d3fa5e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Minimalistic-main/src/components/effects/preloader/preloader.scss) around lines 1–14; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.anim-preloader`.

- transition: all 0.8s 0.3s;

Keep the original SCSS / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-c82e89d3fa5e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is blocked; a working original context is not proof of a working isolated port.

Known blockers: Fragment supplies only preload CSS; no source images or load-progress scene exists to drive a meaningful standalone sequence.
