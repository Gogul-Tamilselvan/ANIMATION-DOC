---
name: fx-2766ad2feab8
description: "Recreate index · init Scrub Titles from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · init Scrub Titles

Use the [implementation guide](../../documentation/fx-2766ad2feab8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) around lines 415–430; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `#title-service-1`.

- gsap.to(t1, { xPercent: 10, scrollTrigger: { trigger: t1, scrub: true } })
- gsap.to(t2, { xPercent: -20, scrollTrigger: { trigger: t2, scrub: true } })
- gsap.to(t3, { xPercent: 50, scrollTrigger: { trigger: t3, scrub: true } })
- gsap.to(t4, { xPercent: -45, scrollTrigger: { trigger: t4, scrub: true } })

Keep the original GSAP / ScrollTrigger / WebGL / Three.js implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-2766ad2feab8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
