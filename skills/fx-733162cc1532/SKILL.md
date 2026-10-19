---
name: fx-733162cc1532
description: "Recreate .footer-up i interaction from stepai-main using the preserved source implementation. Use when this exact effect is requested."
---

# .footer-up i interaction

Use the [implementation guide](../../documentation/fx-733162cc1532.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/stepai-main/dist/live.css) around lines 585–586; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.footer-up i`.

- .footer-up i { width: 46px; height: 46px; border-radius: 50%; display: grid; place-items: center; background: #fff; color: #102d57; transition: transform .25s ease-out, background .25s, color .25s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-733162cc1532/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
