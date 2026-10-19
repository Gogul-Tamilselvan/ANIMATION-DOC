---
name: fx-cde36dc57098
description: "Recreate Layered botanical orbital burst from thenga-main using the preserved source implementation. Use when this exact effect is requested."
---

# Layered botanical orbital burst

Use the [implementation guide](../../documentation/fx-cde36dc57098.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/thenga-main/app/flora.tsx) around lines 137–185; the excerpt alone may depend on its surrounding state.

Trigger: Load / scroll / pointer / click. 

- Front/back fronds, banana leaves, leaflets, nuts and drops share scroll crack/can/splash envelopes; intro backOut bloom, ambient angular drift and depth-dependent pointer parallax.

Keep the original React / GSAP / ScrollTrigger / SVG implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/canvas-particles/fx-cde36dc57098/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
