---
name: fx-964bf52c37c0
description: "Recreate .site-header interaction from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# .site-header interaction

Use the [implementation guide](../../documentation/fx-964bf52c37c0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.site-header`.

- .site-header { position:fixed;inset:0 0 auto;z-index:80;display:flex;align-items:center;gap:38px;padding:27px 4.4vw;transition:background .6s,padding .5s;isolation:isolate }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-964bf52c37c0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
