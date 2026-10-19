---
name: fx-ffe55a4c90fa
description: "Recreate Canvas garment sparkle field from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Canvas garment sparkle field

Use the [implementation guide](../../documentation/fx-ffe55a4c90fa.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/ornaments.js) around lines 177–199; the excerpt alone may depend on its surrounding state.

Trigger: Shared motion frame / scene progress. Target: `.world-intro`.

- Original sparkle renderer uses frame time and scene visibility for luminous accents.

Keep the original Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-ffe55a4c90fa/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
