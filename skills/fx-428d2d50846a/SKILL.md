---
name: fx-428d2d50846a
description: "Recreate Masked heading word cascade from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Masked heading word cascade

Use the [implementation guide](../../documentation/fx-428d2d50846a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.js) around lines 67–127; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. Target: `.industry-card`.

- TreeWalker wraps text words in mask/inner;38ms delays capped380ms; industry/team/closing cards use85/130ms stagger.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-428d2d50846a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
