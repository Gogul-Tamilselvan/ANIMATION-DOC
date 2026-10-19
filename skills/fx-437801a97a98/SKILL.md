---
name: fx-437801a97a98
description: "Recreate Final battle freeze and full storm climax from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Final battle freeze and full storm climax

Use the [implementation guide](../../documentation/fx-437801a97a98.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/finale/Finale.tsx) around lines 226–321; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. Target: `.finale`.

- Scroll-paced 499-frame sequence freezes its final frame; camera pushes in, darkness swallows battlefield, full-screen lightning cadence and vibration build, then silence gathers blue glow before title-card video.
- scrub: 1,

Keep the original React / GSAP / ScrollTrigger / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/typography/fx-437801a97a98/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target absent in tested states; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
