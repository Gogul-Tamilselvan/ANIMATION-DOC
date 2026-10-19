---
name: fx-00e955d76567
description: "Recreate main · ambience (only if an audio asset exists) from GoT-main using the preserved source implementation. Use when this exact effect is requested."
---

# main · ambience (only if an audio asset exists)

Use the [implementation guide](../../documentation/fx-00e955d76567.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/GoT-main/src/main.js) around lines 166–183; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position / viewport progression. Target: `.nav-audio`.

- if (on) { audio.play().catch(() => {}); gsap.to(audio, { volume: 0.4, duration: 1.5 }) } else {
- gsap.to(audio, { volume: 0, duration: 0.8, onComplete: () => audio.pause() })

Keep the original GSAP / ScrollTrigger / Canvas 2D / Lenis implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-00e955d76567/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
