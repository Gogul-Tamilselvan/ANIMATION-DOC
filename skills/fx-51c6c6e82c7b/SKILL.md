---
name: fx-51c6c6e82c7b
description: "Recreate index · init Inner Reveals Once from jagadeeswar-reddy-kannam-main using the preserved source implementation. Use when this exact effect is requested."
---

# index · init Inner Reveals Once

Use the [implementation guide](../../documentation/fx-51c6c6e82c7b.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/jagadeeswar-reddy-kannam-main/src/components/pages/index/index.js) around lines 86–135; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.inner`.

- const inners = Array.from(document.querySelectorAll('.inner'))
- const introLines = Array.from(inner.querySelectorAll('.inner__intro p'))
- // Ensure CSS transforms do not conflict with GSAP
- if (title) title.style.transform = 'translateY(0)'
- const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
- if (subtitle) tl.to(subtitle, { autoAlpha: 1, y: 0, duration: 0.55 }, 0)
- if (title) tl.to(title, { autoAlpha: 1, yPercent: 0, duration: 0.9 }, 0.05)
- tl.to(
- duration: 0.45,
- stagger: 0.08,
- ease: 'power2.out',
- if (subtitle) gsap.set(subtitle, { clearProps: 'transform' })
- if (introLines.length) gsap.set(introLines, { clearProps: 'transform' })
- start: 'top 80%',

Keep the original GSAP / ScrollTrigger / WebGL / Three.js implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/webgl-shaders/fx-51c6c6e82c7b/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
