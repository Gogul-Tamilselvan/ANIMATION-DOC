---
name: fx-372af10bd7c8
description: "Recreate Tunnel compression into white handoff from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Tunnel compression into white handoff

Use the [implementation guide](../../documentation/fx-372af10bd7c8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/sections/Intro/TunnelIntro.tsx) around lines 349–449; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Scroll p^1.35 drives 1050 units of tunnel travel over 5.5 viewports; after p=.78 background/fog become white, fog closes to 2.2, and after .9 canvas releases into hero.
- scrub: 0.6,

Keep the original React / GSAP / ScrollTrigger / Three.js / WebGL / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-372af10bd7c8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
