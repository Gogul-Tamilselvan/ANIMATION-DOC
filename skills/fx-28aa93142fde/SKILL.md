---
name: fx-28aa93142fde
description: "Recreate .text-link:hover:after,.light-link:hover:after,.footer-explore:hover:after interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .text-link:hover:after,.light-link:hover:after,.footer-explore:hover:after interaction

Use the [implementation guide](../../documentation/fx-28aa93142fde.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 86–87; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.text-link:hover:after,.light-link:hover:after,.footer-explore:hover:after`.

- .text-link:hover:after,.light-link:hover:after,.footer-explore:hover:after { transform:scaleX(1);transform-origin:left }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-28aa93142fde/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
