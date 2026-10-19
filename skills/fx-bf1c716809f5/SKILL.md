---
name: fx-bf1c716809f5
description: "Recreate Asset-aware loader filmstrip and split curtain from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Asset-aware loader filmstrip and split curtain

Use the [implementation guide](../../documentation/fx-bf1c716809f5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/interactions.js) around lines 81–141; the excerpt alone may depend on its surrounding state.

Trigger: Load / pointer / scroll / dialog state. Target: `.loader`.

- Images and fonts drive eased percent meter gated by1150ms; photographic loader exits via inset(50% 0 50% 0) over1050ms cubic-bezier(.76,0,.24,1).

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/loaders-entrances/fx-bf1c716809f5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
