---
name: fx-7fc833208511
description: "Recreate Prophecy Atmosphere — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Prophecy Atmosphere — original sequence

Use the [implementation guide](../../documentation/fx-7fc833208511.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/prophecy/ProphecyAtmosphere.tsx) around lines 1–144; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- The calm, sacred atmosphere of the prophecy: slow blue spiritual motes and drifting ash carried on a soft wind, over subtle volumetric rays, low fog and a deep vignette. Almost-black and reverent — nothing here hurries.

Keep the original React / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-7fc833208511/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
