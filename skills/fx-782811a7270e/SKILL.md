---
name: fx-782811a7270e
description: "Recreate Reversible directional section reveals from geetha-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reversible directional section reveals

Use the [implementation guide](../../documentation/fx-782811a7270e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/geetha-main/js/sections.js) around lines 1–48; the excerpt alone may depend on its surrounding state.

Trigger: Viewport entry / visibility. Target: `[data-section]`.

- Intersection ratio .22 adds is-in; leaving below viewport removes it so CSS transitions reverse. data-reveal left/right/up/fade and per-child --d preserve distinct CSS source variations.

Keep the original React / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/visual-treatments/fx-782811a7270e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
