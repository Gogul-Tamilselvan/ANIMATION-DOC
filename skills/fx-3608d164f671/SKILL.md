---
name: fx-3608d164f671
description: "Recreate .desktop-nav a:after interaction from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# .desktop-nav a:after interaction

Use the [implementation guide](../../documentation/fx-3608d164f671.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.desktop-nav a:after`.

- .desktop-nav a:after { content:'';position:absolute;bottom:0;left:0;width:100%;height:1px;background:var(--cream);transform:scaleX(0);transform-origin:right;transition:transform .35s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-3608d164f671/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
