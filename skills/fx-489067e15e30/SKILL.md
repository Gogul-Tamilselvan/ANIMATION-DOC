---
name: fx-489067e15e30
description: "Recreate Living blossoms and leaves from siaara-main using the preserved source implementation. Use when this exact effect is requested."
---

# Living blossoms and leaves

Use the [implementation guide](../../documentation/fx-489067e15e30.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/siaara-main/js/section3.js) around lines 60–120; the excerpt alone may depend on its surrounding state.

Trigger: Load / viewport / pointer according to module. Target: `.or-blossoms`.

- Blossoms y7 rotate0.4 over8.5s and leaves independent9.5s sine yoyo repeating loops.

Keep the original JavaScript / GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/ambient-motion/fx-489067e15e30/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
