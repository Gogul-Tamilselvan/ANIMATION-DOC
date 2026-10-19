---
name: fx-95747082ef62
description: "Recreate .ritual interaction from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .ritual interaction

Use the [implementation guide](../../documentation/fx-95747082ef62.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/globals.css) around lines 74–75; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.ritual`.

- .ritual { background:#fff;transition:transform .45s cubic-bezier(.2,.8,.3,1),border-color .3s,box-shadow .45s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-95747082ef62/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
