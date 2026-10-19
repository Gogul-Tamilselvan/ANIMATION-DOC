---
name: fx-32121390d904
description: "Recreate auth · parallax from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# auth · parallax

Use the [implementation guide](../../documentation/fx-32121390d904.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/auth.js) around lines 421–436; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.fromTo(img, { yPercent: -2 }, {
- yPercent: 2, ease: 'none',
- scrollTrigger: { trigger: img.closest('section'), start: 'top bottom', end: 'bottom top', scrub: 0.8 }

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-32121390d904/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
