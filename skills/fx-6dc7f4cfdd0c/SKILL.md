---
name: fx-6dc7f4cfdd0c
description: "Recreate .text-link:after,.light-link:after,.footer-explore:after interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .text-link:after,.light-link:after,.footer-explore:after interaction

Use the [implementation guide](../../documentation/fx-6dc7f4cfdd0c.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 85–86; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.text-link:after,.light-link:after,.footer-explore:after`.

- .text-link:after,.light-link:after,.footer-explore:after { content:'';position:absolute;left:0;right:0;bottom:-1px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .7s var(--ease) }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-6dc7f4cfdd0c/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
