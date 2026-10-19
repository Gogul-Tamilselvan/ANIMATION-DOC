---
name: fx-cf56b284c184
description: "Recreate Butterfly ribbon-to-orbit-to-gallery parametric path from mamitha-baiju-main using the preserved source implementation. Use when this exact effect is requested."
---

# Butterfly ribbon-to-orbit-to-gallery parametric path

Use the [implementation guide](../../documentation/fx-cf56b284c184.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/mamitha-baiju-main/src/lib/curve.ts) around lines 143–291; the excerpt alone may depend on its surrounding state.

Trigger: Shared journey motion value. 

- Math.sin(drift * 1.3 + seed.phase) * 0.012 +
- Math.cos(wAng) * wRad,
- Math.sin(t * Math.PI * 1.6 + 0.4) * 0.21 +
- Math.sin(drift * 1.7 + seed.phase * 2) * 0.014 +
- Math.sin(wAng) * wRad * 0.8,
- y: (0.26 + Math.sin(t * Math.PI * 2.4 + seed.phase) * 0.05 + seed.drift * 0.02) * vh,
- y: (0.6 + Math.sin(t * Math.PI) * 0.015 + seed.drift * 0.35) * vh,
- y: (0.52 + Math.sin(t * Math.PI * 3 + seed.phase) * 0.14 + seed.drift * 0.3) * vh,
- x: vw * 0.5 + Math.cos(angle) * rx * wobble,
- y: vh * 0.5 + Math.sin(angle) * ry * wobble,
- y: (0.45 + Math.sin(t * Math.PI * 2.2 + seed.phase) * 0.085 + seed.drift * 0.03) * vh,
- Math.sin(u * Math.PI * 2.5 + seed.phase) * 0.018 +
- Math.sin(u * Math.PI * 2.2 + seed.phase) * 0.02 +
- const wob = Math.sin(gu * Math.PI * 7 + seed.phase) * 0.014
- x: vw * 0.5 + Math.cos(fAng) * vw * 0.36 * (1 + seed.drift * 0.06),
- Math.sin(fAng) * canvasHpx * 0.46 * (1 + seed.drift * 0.06) +
- Math.sin(fAng * 3 + seed.phase) * 8,

Keep the original Framer Motion / Parametric curves implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-cf56b284c184/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
