---
name: fx-04cb764a8bd0
description: "Recreate shop · show Image from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# shop · show Image

Use the [implementation guide](../../documentation/fx-04cb764a8bd0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/shop.js) around lines 548–602; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.to(main, { opacity: 0, xPercent: -3, duration: 0.24, ease: 'sine.in', onComplete: function () {
- gsap.fromTo(main, { opacity: 0, xPercent: 3 }, { opacity: 1, xPercent: 0, duration: 0.5, ease: 'luxOut' });

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-04cb764a8bd0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
