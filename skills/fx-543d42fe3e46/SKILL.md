---
name: fx-543d42fe3e46
description: "Recreate Floral logo ring-drawing arrival from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Floral logo ring-drawing arrival

Use the [implementation guide](../../documentation/fx-543d42fe3e46.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/intro.js) around lines 78–138; the excerpt alone may depend on its surrounding state.

Trigger: Load / viewport / pointer according to module. Target: `.ring-draw`.

- Ring strokeDashoffset draws over 1.4s; flowers pop with back.out(1.4), randomized rotation and 1.05s duration.

Keep the original JavaScript / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-543d42fe3e46/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
