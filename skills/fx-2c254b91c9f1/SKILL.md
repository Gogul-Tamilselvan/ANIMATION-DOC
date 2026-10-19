---
name: fx-2c254b91c9f1
description: "Recreate Scripted conversation demo player from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Scripted conversation demo player

Use the [implementation guide](../../documentation/fx-2c254b91c9f1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/explorer.js) around lines 56–116; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. Target: `.dp-chips`.

- Timed bubbles, typing indicators, result cards, selectable scenarios and customer responses replay a simulated conversation.

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-2c254b91c9f1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
