---
name: fx-f4fa239935df
description: "Recreate Battle Atmosphere — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Battle Atmosphere — original sequence

Use the [implementation guide](../../documentation/fx-f4fa239935df.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/duel/BattleAtmosphere.tsx) around lines 1–225; the excerpt alone may depend on its surrounding state.

Trigger: Component mount or source timeline clock. 

- The heavier battle atmosphere: rising warm embers, cool blue energy motes, slowly falling ash, plus impact-driven sparks — over CSS smoke, haze, dramatic light rays and a deep vignette. Darker and more ominous than the hero. The forwarded ref is the root element (for GSAP fades); `controllerRef` exposes `burst()` so the duel can throw sparks on impacts.

Keep the original React / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-f4fa239935df/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
