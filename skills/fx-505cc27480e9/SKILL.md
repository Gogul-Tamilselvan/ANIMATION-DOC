---
name: fx-505cc27480e9
description: "Recreate Smooth Scroll Provider — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Smooth Scroll Provider — original sequence

Use the [implementation guide](../../documentation/fx-505cc27480e9.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/providers/SmoothScrollProvider.tsx) around lines 1–56; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Wraps the app in Lenis smooth scrolling, driven by GSAP's ticker and synced to ScrollTrigger. The heavy `duration`/easing give scroll real cinematic weight. Reduced-motion users keep native scrolling.  Placed in the root layout so every future section inherits the same feel.
- duration: 1.4,

Keep the original React / GSAP / ScrollTrigger / Lenis / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-505cc27480e9/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
