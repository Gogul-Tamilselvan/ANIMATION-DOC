---
name: fx-5ad81e59ecaf
description: "Recreate WAAPI hero line and support entrance from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# WAAPI hero line and support entrance

Use the [implementation guide](../../documentation/fx-5ad81e59ecaf.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.js) around lines 103–163; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. Target: `.hero-copy .line>span`.

- Headlines translateY112% to0,1050ms,1010ms+i90 delay; hero-enter fade14px rise750ms,1360ms+i70 delay.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-5ad81e59ecaf/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
