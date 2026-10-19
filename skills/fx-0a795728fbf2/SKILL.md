---
name: fx-0a795728fbf2
description: "Recreate Archive and product card pointer tilt from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Archive and product card pointer tilt

Use the [implementation guide](../../documentation/fx-0a795728fbf2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/interactions.js) around lines 240–300; the excerpt alone may depend on its surrounding state.

Trigger: Load / pointer / scroll / dialog state. Target: `.footer-brand`.

- Normalized pointer sets --rx/--ry on archive and product image elements; resets when leaving.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-0a795728fbf2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
