---
name: fx-792f3d21a674
description: "Recreate .resource-row interaction from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# .resource-row interaction

Use the [implementation guide](../../documentation/fx-792f3d21a674.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/styles.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.resource-row`.

- .resource-row { display:grid;grid-template-columns:55px 1fr 130px 44px;align-items:center;gap:22px;padding:28px 0;border-bottom:1px solid #d7dddf;transition:padding .3s,background .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-792f3d21a674/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
