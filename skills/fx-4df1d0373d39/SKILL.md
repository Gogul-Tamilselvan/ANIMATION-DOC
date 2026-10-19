---
name: fx-4df1d0373d39
description: "Recreate Underwater drifting light shafts and breathing glow from HABU--main using the preserved source implementation. Use when this exact effect is requested."
---

# Underwater drifting light shafts and breathing glow

Use the [implementation guide](../../documentation/fx-4df1d0373d39.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/HABU--main/components/sections/hero/hero-section.tsx) around lines 39–68; the excerpt alone may depend on its surrounding state.

Trigger: Mount; continuous ambient timeline. Target: `[data-hero="glow"]`.

- gsap.to(ray, {
- duration: 10 + index * 3,
- repeat: -1,
- yoyo: true,
- ease: EASE.ambient,
- gsap.to(q('[data-hero="glow"]'), {
- duration: 12,
- repeat: -1,
- yoyo: true,
- ease: EASE.ambient,
- transformOrigin: "35% 60%",

Keep the original GSAP implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-4df1d0373d39/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
