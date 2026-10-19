---
name: fx-e831ebbc7de2
description: "Recreate Breathing logo and drifting flowers from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Breathing logo and drifting flowers

Use the [implementation guide](../../documentation/fx-e831ebbc7de2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/intro.js) around lines 109–169; the excerpt alone may depend on its surrounding state.

Trigger: Load / viewport / pointer according to module. Target: `.ripple`.

- Logo scales to 1.014 in 3.6s sine yoyo; flowers wander random x/y/rotation over 4.5–8s repeats.

Keep the original JavaScript / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/ambient-motion/fx-e831ebbc7de2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
