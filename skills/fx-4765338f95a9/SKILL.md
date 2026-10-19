---
name: fx-4765338f95a9
description: "Recreate .button interaction from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# .button interaction

Use the [implementation guide](../../documentation/fx-4765338f95a9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.button`.

- .button { display:inline-flex;align-items:center;justify-content:space-between;gap:30px;min-height:46px;padding:14px 21px;font-size:11px;line-height:1.3;transition:background .35s,color .35s,transform .35s,border-color .35s;position:relative }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-4765338f95a9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
