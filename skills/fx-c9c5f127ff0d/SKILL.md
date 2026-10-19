---
name: fx-c9c5f127ff0d
description: "Recreate Smooth Scroll — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Smooth Scroll — original sequence

Use the [implementation guide](../../documentation/fx-c9c5f127ff0d.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/layout/SmoothScroll.tsx) around lines 1–53; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Single rAF loop: Lenis drives ScrollTrigger — 00 §7.3. Also owns in-page anchor scrolling for the whole site, so every link (nav, hero CTAs, footer, and anything we add later) lands below the header.

Keep the original React / GSAP / ScrollTrigger / Lenis / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-c9c5f127ff0d/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
