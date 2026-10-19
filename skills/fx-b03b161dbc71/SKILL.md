---
name: fx-b03b161dbc71
description: "Recreate Hero card spread gather travel cascade from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Hero card spread gather travel cascade

Use the [implementation guide](../../documentation/fx-b03b161dbc71.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.js) around lines 8–68; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. Target: `.journey-sticky`.

- Six cards interpolate spread→stack0.22–0.78s→travel0.68–1.2s→diagonal from1.04s with index0.025s delay and1.22s quartic ease. Mobile uses distinct coordinates.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-b03b161dbc71/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
