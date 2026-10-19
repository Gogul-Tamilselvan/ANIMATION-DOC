---
name: fx-2ce17853cfbc
description: "Recreate .footer links col a:hover:after,.footer links col button:hover:after state interaction from durga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .footer links col a:hover:after,.footer links col button:hover:after state interaction

Use the [implementation guide](../../documentation/fx-2ce17853cfbc.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/durga-main/app/live.css) around lines 111–111; the excerpt alone may depend on its surrounding state.

Trigger: Hover. Target: `.footer-links-col a:hover:after,.footer-links-col button:hover:after`.

- transform:scaleX(1)
- transform-origin:left

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-2ce17853cfbc/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
