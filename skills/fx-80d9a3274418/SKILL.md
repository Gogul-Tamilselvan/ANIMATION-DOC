---
name: fx-80d9a3274418
description: "Recreate main · scroll cue: fades away the moment the journey begins from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · scroll cue: fades away the moment the journey begins

Use the [implementation guide](../../documentation/fx-80d9a3274418.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/main.js) around lines 152–161; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.scroll-cue`.

- gsap.to(cue, { opacity: 0, y: 12, duration: 0.8, ease: 'sine.in' })

Keep the original GSAP / ScrollTrigger / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-80d9a3274418/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is computed state change observed; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
