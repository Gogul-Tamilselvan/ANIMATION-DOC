---
name: fx-73ea221bffa1
description: "Recreate index · init Services Sticky Stack from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · init Services Sticky Stack

Use the [implementation guide](../../documentation/fx-73ea221bffa1.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) around lines 140–267; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.services__stack`.

- const cards = Array.from(stack.querySelectorAll('.service-card'))
- const st = gsap.from(target, {
- duration: 0.8,
- ease: 'circ.out',
- start: 'top 85%',
- card.style.transform = 'none'
- card.style.transform = 'none'
- card.style.transform = ''
- card.style.transform = ''

Keep the original GSAP / ScrollTrigger / WebGL / Three.js / requestAnimationFrame implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-73ea221bffa1/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
