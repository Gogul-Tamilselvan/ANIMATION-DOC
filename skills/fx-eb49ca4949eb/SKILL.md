---
name: fx-eb49ca4949eb
description: "Recreate main · roll from one-piece--main using the preserved source implementation. Use when this exact effect is requested."
---

# main · roll

Use the [implementation guide](../../documentation/fx-eb49ca4949eb.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/one-piece--main/js/main.js) around lines 61–69; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- .to(el, { yPercent: -115, duration: 0.3, ease: 'power2.in' })
- .fromTo(el, { yPercent: 115 }, { yPercent: 0, duration: 0.55, ease: 'power3.out' });

Keep the original GSAP / ScrollTrigger / Framer Motion / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-eb49ca4949eb/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
