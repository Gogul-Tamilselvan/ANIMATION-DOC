---
name: fx-ee934492302f
description: "Recreate .behind pin visual treatment from GIRL-main using the preserved source implementation. Use when this exact effect is requested."
---

# .behind pin visual treatment

Use the [implementation guide](../../documentation/fx-ee934492302f.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GIRL-main/behind.css) around lines 34–44; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.behind__pin`.

- position:sticky;
top:0;
height:100vh;
height:100dvh;
min-height:520px;
overflow:hidden;
isolation:isolate;
cursor:grab;

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-ee934492302f/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
