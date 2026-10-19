---
name: fx-2f90305f569a
description: "Recreate .is arrows .arrows i transition from cinematic-portofilo-main using the preserved source implementation. Use when this exact effect is requested."
---

# .is arrows .arrows i transition

Use the [implementation guide](../../documentation/fx-2f90305f569a.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/cinematic-portofilo-main/src/styles/app.css) around lines 353–358; the excerpt alone may depend on its surrounding state.

Trigger: Source class, state, viewport condition, or CSS animation. Target: `.is-arrows .arrows i`.

- opacity: .92
- transform: none
- transition: transform .62s var(--ease-out), opacity .4s linear
- transition-delay: calc(var(--i) * .06s)

Keep the original CSS implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/hover-state/fx-2f90305f569a/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
