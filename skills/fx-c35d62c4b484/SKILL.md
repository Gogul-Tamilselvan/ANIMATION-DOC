---
name: fx-c35d62c4b484
description: "Recreate Velocity Marquee — original sequence from -Gireesh-Portfolio-master using the preserved source implementation. Use when this exact effect is requested."
---

# Velocity Marquee — original sequence

Use the [implementation guide](../../documentation/fx-c35d62c4b484.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/-Gireesh-Portfolio-master/components/ui/VelocityMarquee.tsx) around lines 1–118; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- VelocityMarquee — scroll-velocity marquee, rebuilt from scratch (ReactBits ScrollVelocity as the interaction benchmark).  · each row drifts continuously in its own base direction · scrolling accelerates the drift; scrolling up flips the direction · seamless infinite wrap: 4 copies per row, xPercent wrapped in (-25, 0] · transform-only, one shared gsap ticker, reduced-motion → static rows
- const COPIES = 4;

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-c35d62c4b484/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
