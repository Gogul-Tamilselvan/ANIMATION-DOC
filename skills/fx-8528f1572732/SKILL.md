---
name: fx-8528f1572732
description: "Recreate .cursor.is-drag .cursor-ring:before,.cursor.is-drag .cursor-ring:after interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .cursor.is-drag .cursor-ring:before,.cursor.is-drag .cursor-ring:after interaction

Use the [implementation guide](../../documentation/fx-8528f1572732.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 50–51; the excerpt alone may depend on its surrounding state.

Trigger: Hover/focus/state change. Target: `.cursor.is-drag .cursor-ring:before,.cursor.is-drag .cursor-ring:after`.

- .cursor.is-drag .cursor-ring:before,.cursor.is-drag .cursor-ring:after { content:'';position:absolute;top:50%;width:5px;height:5px;margin-top:-3px;border:solid #fff;border-width:1px 1px 0 0 }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-8528f1572732/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
