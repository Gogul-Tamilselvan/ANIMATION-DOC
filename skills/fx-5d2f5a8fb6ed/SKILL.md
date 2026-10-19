---
name: fx-5d2f5a8fb6ed
description: "Recreate index · init Contact Summary from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · init Contact Summary

Use the [implementation guide](../../documentation/fx-5d2f5a8fb6ed.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) around lines 569–645; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `#contact-summary`.

- willChange: 'transform,opacity',
- tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
- tl.to(split.words, {
- duration: 0.9,
- stagger: { each: 0.03, from: 'start' },
- tl.fromTo(
- { autoAlpha: 1, y: 0, duration: 0.45 }
- start: 'top 85%',

Keep the original GSAP / ScrollTrigger / WebGL / Three.js implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-5d2f5a8fb6ed/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
