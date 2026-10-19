---
name: fx-36d73b30d351
description: "Recreate .is-lit .hero__type::before interaction from radhimaa-main using the preserved source implementation. Use when this exact effect is requested."
---

# .is-lit .hero__type::before interaction

Use the [implementation guide](../../documentation/fx-36d73b30d351.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/radhimaa-main/assets/css/hero.css) around lines 264–269; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.is-lit .hero__type::before`.

- .is-lit .hero__type::before { opacity: 1;
  transition: opacity 1600ms cubic-bezier(.3, 0, .3, 1); }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-36d73b30d351/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
