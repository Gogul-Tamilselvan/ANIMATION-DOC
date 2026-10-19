---
name: fx-0724f436ea24
description: "Recreate Product source-to-gallery shared-image flight from vara-studio-main using the preserved source implementation. Use when this exact effect is requested."
---

# Product source-to-gallery shared-image flight

Use the [implementation guide](../../documentation/fx-0724f436ea24.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/vara-studio-main/dist/app.js) around lines 56–116; the excerpt alone may depend on its surrounding state.

Trigger: Product card click. Target: `.opening-plane`.

- Product plane flies from source card through center hold offsets.33/.49 to destination over1350ms. Companion ghost planes fan with1450+i60ms; dialog background shifts1200ms and details rise650ms.

Keep the original JavaScript / Web Animations API implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/transitions/fx-0724f436ea24/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
