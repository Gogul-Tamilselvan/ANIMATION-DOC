---
name: fx-d35f18423f2e
description: "Recreate paper — original sequence from Enigma-main using the preserved source implementation. Use when this exact effect is requested."
---

# paper — original sequence

Use the [implementation guide](../../documentation/fx-d35f18423f2e.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Enigma-main/src/lib/paper.ts) around lines 1–90; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- PAPER The background is not a colour, it is a stack of four things:    1. warm stock          a flat, slightly yellowed white   2. printed grid        ruled lines, masked by low-frequency noise so the                          ink density varies the way real graph paper does   3. crumple             feTurbulence run through feDiffuseLighting, which                          produces genuine soft creases rather than a texture                          photo — and costs one rasterisation, once   4. fibre               fine grain, tiled small  Everything is generated as a data URI so it is deterministic, weightless, and never fetches a JPEG of somebody else's paper.

Keep the original JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-d35f18423f2e/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
