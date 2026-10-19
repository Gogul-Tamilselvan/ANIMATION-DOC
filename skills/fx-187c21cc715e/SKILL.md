---
name: fx-187c21cc715e
description: "Recreate Jewellery pointer parallax and hanging-group drag from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Jewellery pointer parallax and hanging-group drag

Use the [implementation guide](../../documentation/fx-187c21cc715e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/sections.js) around lines 372–424; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `[data-pointer-parallax], [data-drag-rotate]`.

- Hosts write --mx/--my from normalized pointer; data-drag-rotate groups rotate a few degrees while dragging and settle on release.

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-187c21cc715e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
