---
name: fx-de130c124713
description: "Recreate main · mark from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · mark

Use the [implementation guide](../../documentation/fx-de130c124713.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/main.js) around lines 1339–1395; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.fromTo($('svg', wb), { scale: 1 },
- { scale: 1.16, duration: 0.16, yoyo: true, repeat: 1, ease: 'sine.out' });
- gsap.fromTo(o, { xPercent: -7 }, {
- xPercent: 7, ease: 'none',
- scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.8 }

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-de130c124713/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
