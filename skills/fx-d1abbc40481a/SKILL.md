---
name: fx-d1abbc40481a
description: "Recreate .hotspot small interaction from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# .hotspot small interaction

Use the [implementation guide](../../documentation/fx-d1abbc40481a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.hotspot small`.

- .hotspot small { position:absolute;top:-39px;white-space:nowrap;background:#110b2dd9;padding:9px 12px;font-size:10px;opacity:0;transform:translateY(6px);transition:.3s;pointer-events:none }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-d1abbc40481a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
