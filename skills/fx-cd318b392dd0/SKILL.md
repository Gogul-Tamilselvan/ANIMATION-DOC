---
name: fx-cd318b392dd0
description: "Recreate .looks med visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .looks med visual treatment

Use the [implementation guide](../../documentation/fx-cd318b392dd0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/looks.css) around lines 271–281; the excerpt alone may depend on its surrounding state.

Trigger: Mount, timeline, or component state. Target: `.looks__med`.

- transform-style:preserve-3d;
- transform:rotateY(calc(6deg + var(--sway,0deg))) rotateX(3.5deg);

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/3d-perspective/fx-cd318b392dd0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
