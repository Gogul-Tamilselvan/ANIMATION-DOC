---
name: fx-f75b2a32fb1d
description: "Recreate .header-inner nava:after,.header-inner navbutton:not(.button):after interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .header-inner nav>a:after,.header-inner nav>button:not(.button):after interaction

Use the [implementation guide](../../documentation/fx-f75b2a32fb1d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/styles.css) around lines 2–2; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.header-inner nav>a:after,.header-inner nav>button:not(.button):after`.

- .header-inner nav>a:after,.header-inner nav>button:not(.button):after { content:'';position:absolute;bottom:2px;left:0;width:100%;height:1px;background:currentColor;transform:scaleX(0);transform-origin:right;transition:transform .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f75b2a32fb1d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
