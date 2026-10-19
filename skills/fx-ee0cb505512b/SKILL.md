---
name: fx-ee0cb505512b
description: "Recreate index · init Footer Animations from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · init Footer Animations

Use the [implementation guide](../../documentation/fx-ee0cb505512b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) around lines 338–410; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `#footer`.

- defaults: { ease: 'power2.out' },
- if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.75 }, 0)
- if (title) tl.to(title, { autoAlpha: 1, y: 0, duration: 0.95 }, 0.12)
- tl.to(
- { autoAlpha: 1, y: 0, duration: 0.7, stagger: 0.12 },
- tl.to(
- { autoAlpha: 1, y: 0, duration: 0.95, stagger: 0.14 },
- tl.fromTo(
- { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.04, ease: 'power1.out' },
- start: 'top bottom-=120',

Keep the original GSAP / ScrollTrigger / WebGL / Three.js implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-ee0cb505512b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
