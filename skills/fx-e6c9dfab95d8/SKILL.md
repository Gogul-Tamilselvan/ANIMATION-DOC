---
name: fx-e6c9dfab95d8
description: "Recreate Drag-controlled perspective video marquee from Aivinci-main using the preserved source implementation. Use when this exact effect is requested."
---

# Drag-controlled perspective video marquee

Use the [implementation guide](../../documentation/fx-e6c9dfab95d8.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Aivinci-main/src/sections/Work.tsx) around lines 108–326; the excerpt alone may depend on its surrounding state.

Trigger: Pointer interaction; see the original event handlers. Target: `#work`.

- Duplicated card sets wrap continuously right to left; center cards face front while edge cards yaw/deepen. Hover, press and focus ease to hold; drag supports mouse and touch while vertical touch remains page scrolling.
- duration: 0.8,
- ease: EASE.cine,

Keep the original React / GSAP / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-e6c9dfab95d8/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is target found · motion unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
