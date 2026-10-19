---
name: fx-3c1971ba40c8
description: "Recreate .toast interaction from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# .toast interaction

Use the [implementation guide](../../documentation/fx-3c1971ba40c8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/styles.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.toast`.

- .toast { position:fixed;bottom:35px;left:50%;transform:translate(-50%,20px);padding:15px 24px;background:var(--ink);color:#fff;font-size:11px;z-index:100;opacity:0;pointer-events:none;transition:opacity .3s,transform .5s var(--ease);max-width:90vw;text-align:center }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-3c1971ba40c8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
