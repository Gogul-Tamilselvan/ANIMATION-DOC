---
name: fx-ebdd11f7c5a4
description: "Recreate index · init Hero Intro from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · init Hero Intro

Use the [implementation guide](../../documentation/fx-ebdd11f7c5a4.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) around lines 47–81; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.hero`.

- const introLines = Array.from(inner.querySelectorAll('.inner__intro p'))
- // Ensure CSS transforms do not conflict with GSAP
- if (title) title.style.transform = 'translateY(0)'
- const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
- if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.6 }, 0)
- if (title) tl.to(title, { autoAlpha: 1, yPercent: 0, duration: 1.0 }, 0.08)
- tl.to(
- { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.08 },
- if (subtitle) gsap.set(subtitle, { clearProps: 'transform' })
- if (introLines.length) gsap.set(introLines, { clearProps: 'transform' })

Keep the original GSAP / ScrollTrigger / WebGL / Three.js implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-ebdd11f7c5a4/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
