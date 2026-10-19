---
name: fx-d5006980d9e2
description: "Recreate Scroll-rise footer letters with pointer wave from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Scroll-rise footer letters with pointer wave

Use the [implementation guide](../../documentation/fx-d5006980d9e2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/interactions.js) around lines 255–315; the excerpt alone may depend on its surrounding state.

Trigger: Load / pointer / scroll / dialog state. Target: `.footer-brand`.

- Footer letters reveal with staggered progress; pointer proximity produces squared lift and±4deg leaning with150ms damping.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-d5006980d9e2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
