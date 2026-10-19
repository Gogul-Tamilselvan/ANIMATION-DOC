---
name: fx-33d16e6162d0
description: "Recreate shop · reveal Cards from Mahira-main using the preserved source implementation. Use when this exact effect is requested."
---

# shop · reveal Cards

Use the [implementation guide](../../documentation/fx-33d16e6162d0.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Mahira-main/js/shop.js) around lines 314–325; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. 

- gsap.fromTo(cards, { y: 34, opacity: 0 }, {
- y: 0, opacity: 1, duration: 0.85, ease: 'luxOut', stagger: 0.06, delay: at || 0.35

Keep the original GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-33d16e6162d0/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
