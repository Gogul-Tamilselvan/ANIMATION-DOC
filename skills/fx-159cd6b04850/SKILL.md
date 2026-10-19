---
name: fx-159cd6b04850
description: "Recreate Frame Sequence Canvas — original sequence from Bahubali-main using the preserved source implementation. Use when this exact effect is requested."
---

# Frame Sequence Canvas — original sequence

Use the [implementation guide](../../documentation/fx-159cd6b04850.md) for setup, exact timing, rendering technique, dependencies, customization and verification limits. Read the [complete original source](../../source-references/Bahubali-main/src/components/shared/FrameSequenceCanvas.tsx) around lines 1–162; the excerpt alone may depend on its surrounding state.

Trigger: Scroll position; reversible where the source maps progress. 

- Config-driven twin of the hero canvas: paints a scroll-scrubbed frame sequence with DPR-aware cover-fit, or degrades to a looping muted video on mobile / reduced-motion. Drawing is imperative so one ScrollTrigger can drive it without React re-renders.

Keep the original React / GSAP / ScrollTrigger / Canvas 2D / requestAnimationFrame / JavaScript implementation and its layering. Preserve source viewport conditions []. Copy companion styles and local assets from the retained source tree. Resolve project aliases and keep React providers, teardown and event ownership. Do not replace the scene with a generic fade, scale or screenshot.

The [reusable context player](../../animations/scroll-storytelling/fx-159cd6b04850/implementation.mjs) is the working integration path where isolation would change behavior. Its shared API lives in [original-scene.mjs](../../components/original-scene.mjs). For a standalone component port, inspect imports and extract the dependency closure before claiming independence.

Verify the actual trigger, before/after state, responsive breakpoint and reduced-motion behavior in the target application. The catalog status is scene-level implementation · unverified; a working original context is not proof of a working isolated port.

Check the linked guide for browser adapter and external-resource limitations.
