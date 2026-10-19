---
name: fx-81e6cce83a7e
description: "Recreate Live header vertical ticker from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Live header vertical ticker

Use the [implementation guide](../../documentation/fx-81e6cce83a7e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/header.js) around lines 120–159; the excerpt alone may depend on its surrounding state.

Trigger: Pointer / scroll / demo bus. 

- Current text rises-120%/fades240ms then incoming text rises from120% over460ms; cancels prior animations.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-81e6cce83a7e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
