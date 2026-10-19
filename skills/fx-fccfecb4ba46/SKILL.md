---
name: fx-fccfecb4ba46
description: "Recreate Atmosphere Layer — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Atmosphere Layer — original sequence

Use the [implementation guide](../../documentation/fx-fccfecb4ba46.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/hero/AtmosphereLayer.tsx) around lines 1–168; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. 

- The living atmosphere: volumetric blue god-rays, a divine overhead glow, drifting fog and a canvas field of slow-rising luminous dust — all layered with a cinematic vignette and film grain.  The CSS layers (rays/glow/fog/vignette/grain) animate on the compositor via transform/opacity only. The particle field runs a lightweight rAF loop with additive blending and a gentle pointer parallax so the scene subtly breathes around the cursor. Everything stays slow, soft and continuous.
- const PARTICLE_COUNT = 72;

Keep the original React / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/pointer-physics/fx-fccfecb4ba46/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
