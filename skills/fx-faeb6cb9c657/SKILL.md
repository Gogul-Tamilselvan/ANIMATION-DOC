---
name: fx-faeb6cb9c657
description: "Recreate Best seller bowls and shadow drift from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Best seller bowls and shadow drift

Use the [implementation guide](../../documentation/fx-faeb6cb9c657.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/section5.js) around lines 98–158; the excerpt alone may depend on its surrounding state.

Trigger: Load / viewport / pointer according to module. Target: `.bs-shadow`.

- Shadow x8 over12s and bowls independent9.5s sine yoyo loops.

Keep the original JavaScript / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/ambient-motion/fx-faeb6cb9c657/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
