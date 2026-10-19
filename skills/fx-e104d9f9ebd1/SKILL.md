---
name: fx-e104d9f9ebd1
description: "Recreate Fabric curtain and spinning docked logo transition from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Fabric curtain and spinning docked logo transition

Use the [implementation guide](../../documentation/fx-e104d9f9ebd1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/intro.js) around lines 127–187; the excerpt alone may depend on its surrounding state.

Trigger: Load / viewport / pointer according to module. Target: `.ripple`.

- Ring pulses expand/fade, floral ornaments scatter, shader fabric sweeps via ty/tx/rot/amp; logo rotates -360 and lands in header with overshoot correction.

Keep the original JavaScript / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-e104d9f9ebd1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
