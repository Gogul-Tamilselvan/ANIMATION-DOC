---
name: fx-75e72adba141
description: "Recreate .hotspot interaction from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hotspot interaction

Use the [implementation guide](../../documentation/fx-75e72adba141.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.hotspot`.

- .hotspot { position:absolute;width:44px;height:44px;padding:0;display:grid;place-items:center;border-radius:50%;border:1px solid #fcf5e5aa;background:#120d2845;backdrop-filter:blur(3px);pointer-events:auto;transition:background .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-75e72adba141/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
