---
name: fx-d6feca0a2882
description: "Recreate Archive floating cards with staggered scroll depth from varasaree-main using the preserved source implementation. Use when this exact effect is requested."
---

# Archive floating cards with staggered scroll depth

Use the [implementation guide](../../documentation/fx-d6feca0a2882.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/varasaree-main/dist/motion.js) around lines 105–137; the excerpt alone may depend on its surrounding state.

Trigger: Scroll / drag / pointer / load. Target: `.motion-control`.

- Eight independently positioned/scaled cards move at alternating.9/1.08 speed and rotate±(2+4p) degrees; mobile changes x/scale.

Keep the original JavaScript / CSS / matrix3d implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/parallax-and-depth/fx-d6feca0a2882/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
