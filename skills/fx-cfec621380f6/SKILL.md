---
name: fx-cfec621380f6
description: "Recreate Editorial drift craft iris and responsive scene accents from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Editorial drift craft iris and responsive scene accents

Use the [implementation guide](../../documentation/fx-cfec621380f6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/interactions.js) around lines 299–359; the excerpt alone may depend on its surrounding state.

Trigger: Load / pointer / scroll / dialog state. Target: `.craft-photo`.

- Frame hook applies velocity skew clamped±2.6, parallax drift, craft inset reveal/scale1.3→1, split craft title and horizontal silk text drift.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-cfec621380f6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
