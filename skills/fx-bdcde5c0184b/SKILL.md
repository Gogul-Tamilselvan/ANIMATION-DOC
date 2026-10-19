---
name: fx-bdcde5c0184b
description: "Recreate Visibility-aware demo autoplay timer from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Visibility-aware demo autoplay timer

Use the [implementation guide](../../documentation/fx-bdcde5c0184b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/explorer.js) around lines 152–187; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. Target: `.feature-bottom`.

- RAF progress fills active chip and advances scenario at duration; hover/visibility/reduced-motion control autoplay.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-bdcde5c0184b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
