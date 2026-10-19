---
name: fx-474f140fa8d7
description: "Recreate .service-toggle interaction from Telangana-tech-main using the preserved source implementation. Use when this exact effect is requested."
---

# .service-toggle interaction

Use the [implementation guide](../../documentation/fx-474f140fa8d7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Telangana-tech-main/dist/styles.css) around lines 3–3; the excerpt alone may depend on its surrounding state.

Trigger: Element state or property change. Target: `.service-toggle`.

- .service-toggle { height:31px;width:31px;border:1px solid #d2dadd;border-radius:50%;display:grid;place-items:center;font-size:1.2rem;transition:all .3s }

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-474f140fa8d7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
