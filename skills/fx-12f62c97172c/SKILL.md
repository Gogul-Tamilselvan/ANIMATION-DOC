---
name: fx-12f62c97172c
description: "Recreate Craft image inspection loupe from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Craft image inspection loupe

Use the [implementation guide](../../documentation/fx-12f62c97172c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/interactions.js) around lines 156–216; the excerpt alone may depend on its surrounding state.

Trigger: Load / pointer / scroll / dialog state. Target: `.craft`.

- Pointer-centered circular magnifier uses2.6x image projection and115px radius, correct object-cover image offsets.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/images-media/fx-12f62c97172c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
