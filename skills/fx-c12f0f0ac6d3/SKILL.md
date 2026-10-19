---
name: fx-c12f0f0ac6d3
description: "Recreate Character Orbit — original sequence from AVENGERS-DOOMSDAY--main using the preserved source implementation. Use when this exact effect is requested."
---

# Character Orbit — original sequence

Use the [implementation guide](../../documentation/fx-c12f0f0ac6d3.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/AVENGERS-DOOMSDAY--main/components/overlays/CharacterOrbit.tsx) around lines 1–179; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Section 2 — the six character cards.  Real DOM <video> panels (autoplay · loop · muted · playsInline, object-fit cover, no controls) orbit the central WebGL Doom model. As `signals.showcase` scrubs, the ring rotates; each card eases to the front (large, bright, glowing) then behind the model (small, dim, blurred). Depth is REAL: the wrapper creates no stacking context, so each card's z-index straddles the transparent atmosphere canvas (z3) — front cards (z4) over the model, back cards (z2) genuinely behind it. Videos live in fixed DOM slots and only pause when the section is off-screen, so they never restart, reload, or flicker while orbiting.
- const TAU = Math.PI * 2;
- const N = CHARACTERS.length;

Keep the original React / WebGL / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-c12f0f0ac6d3/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
