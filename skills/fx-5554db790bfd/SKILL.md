---
name: fx-5554db790bfd
description: "Recreate Atmosphere — original sequence from -paradise-main using the preserved source implementation. Use when this exact effect is requested."
---

# Atmosphere — original sequence

Use the [implementation guide](../../documentation/fx-5554db790bfd.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-paradise-main/src/components/Atmosphere.jsx) around lines 1–146; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- Atmosphere Dust motes and drifting smoke on ONE canvas (no DOM particles). It has no loop of its own: the Hero's single rAF engine calls `render(dt, frame)` so everything on screen shares one clock.  Depth: every mote has a z (0.15–1). Near motes are bigger, brighter, move more with the mouse, and rush past faster when you scroll — so scrolling feels like travelling THROUGH the air of the film.
- const N = reduce ? 24 : small ? 42 : 90;
- const S = Math.max(W, H) * 0.75;

Keep the original React / Canvas 2D / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-5554db790bfd/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
