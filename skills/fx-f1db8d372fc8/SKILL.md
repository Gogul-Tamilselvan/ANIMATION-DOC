---
name: fx-f1db8d372fc8
description: "Recreate .mega-menu.open interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .mega-menu.open interaction

Use the [implementation guide](../../documentation/fx-f1db8d372fc8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 118–119; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.mega-menu.open`.

- .mega-menu.open { opacity: 1; visibility: visible; transform: none; transition: opacity .25s, transform .5s var(--ease), visibility 0s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-f1db8d372fc8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
