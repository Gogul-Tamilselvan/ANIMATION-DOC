---
name: fx-b7243dda7bed
description: "Recreate Smooth anchor and scroll-reactive header from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# Smooth anchor and scroll-reactive header

Use the [implementation guide](../../documentation/fx-b7243dda7bed.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/interactions.js) around lines 150–218; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `.desktop-nav a, .mobile-nav a`.

- In-page links smoothly travel to target with delayed focus and input cancellation; scroll updates header class, reading progress and hero layer transforms.

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-b7243dda7bed/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
