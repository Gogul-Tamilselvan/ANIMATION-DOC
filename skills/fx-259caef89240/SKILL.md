---
name: fx-259caef89240
description: "Recreate .pill-button interaction from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# .pill-button interaction

Use the [implementation guide](../../documentation/fx-259caef89240.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/globals.css) around lines 8–8; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.pill-button`.

- .pill-button { display:inline-flex;align-items:center;justify-content:center;gap:32px;border:1px solid var(--green);border-radius:40px;background:none;color:var(--green);font-size:12px;padding:16px 23px;transition:background .3s,color .3s;margin-top:20px }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-259caef89240/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
