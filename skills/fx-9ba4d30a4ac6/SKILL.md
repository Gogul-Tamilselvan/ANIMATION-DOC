---
name: fx-9ba4d30a4ac6
description: "Recreate main · skip button from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · skip button

Use the [implementation guide](../../documentation/fx-9ba4d30a4ac6.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/main.js) around lines 162–165; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- skipBtn.addEventListener('click', () => scrollTo('#hero', { duration: 2.6 }))
- gsap.to(skipBtn, { opacity: 1, duration: 1.2, delay: 1.6, ease: 'sine.out' })

Keep the original GSAP / ScrollTrigger / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-9ba4d30a4ac6/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
