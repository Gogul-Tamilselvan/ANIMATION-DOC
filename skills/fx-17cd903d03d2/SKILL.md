---
name: fx-17cd903d03d2
description: "Recreate portal · init Portal from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# portal · init Portal

Use the [implementation guide](../../documentation/fx-17cd903d03d2.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/portal/portal.js) around lines 208–323; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- .to(veil, { opacity: 1, duration: 0.45, ease: 'power1.in' })
- .to(veil, { opacity: 0, duration: 0.6, ease: 'power1.out' }, '+=0.15')
- .to(state, { t: 1, duration: coverDuration, ease: 'power2.in' }, 0.12)
- .to(state, { t: 2, duration: revealDuration, ease: 'power3.out' }, `+=${0.22}`)

Keep the original GSAP / Canvas 2D / WebGL / Three.js implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-17cd903d03d2/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
