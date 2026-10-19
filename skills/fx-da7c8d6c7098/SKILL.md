---
name: fx-da7c8d6c7098
description: "Recreate Inbox statistics tween and activity graph from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Inbox statistics tween and activity graph

Use the [implementation guide](../../documentation/fx-da7c8d6c7098.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/inbox.js) around lines 263–323; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. 

- Stats values interpolate; rolling6s activity buckets redraw sparkline while conversations and typing update.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/data-animation/fx-da7c8d6c7098/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
