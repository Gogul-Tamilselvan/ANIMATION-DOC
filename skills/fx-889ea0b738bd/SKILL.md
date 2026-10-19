---
name: fx-889ea0b738bd
description: "Recreate .footer giant b:hover state interaction from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .footer giant b:hover state interaction

Use the [implementation guide](../../documentation/fx-889ea0b738bd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/live.css) around lines 123–123; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.footer-giant b:hover`.

- transform:translateY(-8%)
- filter:brightness(1.25)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-889ea0b738bd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
