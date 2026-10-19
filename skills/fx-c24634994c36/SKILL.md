---
name: fx-c24634994c36
description: "Recreate Finale name, thunder, fire and burning title from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Finale name, thunder, fire and burning title

Use the [implementation guide](../../documentation/fx-c24634994c36.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/site/Finale.jsx) around lines 25–172; the excerpt alone may depend on its surrounding state.

Trigger: User click, tap, or press. Target: `#finale`.

- Video-clock name at ~7s, in at ~18s, strikes/fire near 19s, per-letter title ignition near 20s, credits near 23s; holds last frame with continuing fire.
- const S = { visible: false, ended: false, lastT: 0, flash: 0, shake: 0, bolts: [], embers: [], time: 0, last: performance.now(), vars: {} };

Keep the original React / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-c24634994c36/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
