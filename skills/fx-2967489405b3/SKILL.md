---
name: fx-2967489405b3
description: "Recreate Pinned stack turn fan and resolved grid from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Pinned stack turn fan and resolved grid

Use the [implementation guide](../../documentation/fx-2967489405b3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/motion.js) around lines 22–82; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. Target: `.journey-sticky`.

- Scroll phases arrival.01–.16, turn.18–.34, fan.36–.66 per-card.009 offset, grid.72–.96 per-card-.008; interpolate rotateXYZ/scale/x/y.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-2967489405b3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
