---
name: fx-9fc24b2899f5
description: "Recreate index · loop from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · loop

Use the [implementation guide](../../documentation/fx-9fc24b2899f5.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) around lines 863–891; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- base.y + Math.sin(tt * FLOAT_SPEED) * (FLOAT_Y * floatAmp)
- base.rx + Math.sin(tt * FLOAT_SPEED) * (FLOAT_RX * floatAmp)
- base.rz + Math.sin(tt * (FLOAT_SPEED * 0.8)) * (FLOAT_RZ * floatAmp)

Keep the original GSAP / ScrollTrigger / WebGL / Three.js / requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-9fc24b2899f5/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
