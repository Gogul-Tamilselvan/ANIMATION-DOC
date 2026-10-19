---
name: fx-a999f3514028
description: "Recreate .chapter-label interaction from VISITE-main using the preserved source implementation. Use when this exact effect is requested."
---

# .chapter-label interaction

Use the [implementation guide](../../documentation/fx-a999f3514028.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/VISITE-main/app/globals.css) around lines 4–4; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.chapter-label`.

- .chapter-label { position:absolute;right:28px;white-space:nowrap;font-size:9px;background:#100b27b5;padding:6px 9px;opacity:0;transform:translateX(6px);transition:.3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-a999f3514028/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
