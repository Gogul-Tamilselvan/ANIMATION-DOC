---
name: fx-6e3bd847e9c9
description: "Recreate Inbox FLIP conversation reorder from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# Inbox FLIP conversation reorder

Use the [implementation guide](../../documentation/fx-6e3bd847e9c9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live/inbox.js) around lines 139–199; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / simulated conversation / interaction. Target: `.li-empty`.

- Measures list positions and animates delta translateY to none over520ms cubic-bezier(.22,1,.36,1).

Keep the original JavaScript / CSS / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/layouts-cards/fx-6e3bd847e9c9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
