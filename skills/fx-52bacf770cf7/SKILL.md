---
name: fx-52bacf770cf7
description: "Recreate Finale scroll-driven second still cover from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# Finale scroll-driven second still cover

Use the [implementation guide](../../documentation/fx-52bacf770cf7.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/scene6/boot6.js) around lines 36–127; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Once second still resolves, scroll drives a damped/eased left-to-right cover after deadzone; first frame shifts aside and dims under the incoming frame.

Keep the original Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-52bacf770cf7/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
