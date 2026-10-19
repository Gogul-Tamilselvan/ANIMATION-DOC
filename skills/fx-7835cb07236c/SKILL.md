---
name: fx-7835cb07236c
description: "Recreate TGTS one-time viewport reveal from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# TGTS one-time viewport reveal

Use the [implementation guide](../../documentation/fx-7835cb07236c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/app.js) around lines 44–129; the excerpt alone may depend on its surrounding state.

Trigger: Original component state / clock / scroll / pointer as described. Target: `.reveal`.

- IntersectionObserver threshold.08 adds visible and unobserves; device/user motion preferences gate initial hidden state.

Keep the original JavaScript / CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-7835cb07236c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
