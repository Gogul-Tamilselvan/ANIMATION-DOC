---
name: fx-fa6b68449b13
description: "Recreate Reactive magnetic controls with click ripple from gireesh-main using the preserved source implementation. Use when this exact effect is requested."
---

# Reactive magnetic controls with click ripple

Use the [implementation guide](../../documentation/fx-fa6b68449b13.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/gireesh-main/interactions.js) around lines 45–83; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `.reactive-control`.

- Fine pointer moves controls toward center displacement, writes radial highlight coordinates; click injects expanding/fading .65s ripple; pointerleave and blur reset magnet.

Keep the original requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-fa6b68449b13/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target animation API observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
