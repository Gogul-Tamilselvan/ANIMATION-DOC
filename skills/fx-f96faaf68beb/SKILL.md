---
name: fx-f96faaf68beb
description: "Recreate .section-line:after interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .section-line:after interaction

Use the [implementation guide](../../documentation/fx-f96faaf68beb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 72–73; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.section-line:after`.

- .section-line:after { content:'';position:absolute;left:var(--pad);right:var(--pad);bottom:-16px;height:1px;background:var(--line);transform:scaleX(0);transform-origin:left;transition:transform 1.8s var(--curtain) .1s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-f96faaf68beb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
